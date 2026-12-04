import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import { services } from "@/data/services";
import { EmailConfigError, getEmailConfig } from "@/lib/env";
import { generateReference } from "@/lib/email/shared";
import { OwnerSendError, sendEnquiry } from "@/lib/email/send";
import { verifyTurnstile } from "@/lib/email/turnstile";

const MIN_FILL_MS = 3000;

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  // Honeypot: accept silently so bots do not learn the check.
  if (
    payload !== null &&
    typeof payload === "object" &&
    typeof (payload as Record<string, unknown>).website === "string" &&
    ((payload as Record<string, unknown>).website as string).trim() !== ""
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        reason: "validation",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Time trap: a genuine visitor cannot complete the form in under three seconds.
  if (typeof data.startedAt === "number" && Date.now() - data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const limited = await checkRateLimit({ ip, email: data.email });
  if (limited.limited) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429 },
    );
  }

  const turnstile = await verifyTurnstile(data.turnstileToken, ip);
  if (!turnstile.ok) {
    if (turnstile.reason === "misconfigured") {
      console.error("[email] Turnstile secret is set but NEXT_PUBLIC_TURNSTILE_SITE_KEY is missing");
      return NextResponse.json(
        { ok: false, reason: "unconfigured" },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { ok: false, reason: "verification" },
      { status: 400 },
    );
  }

  let config;
  try {
    config = getEmailConfig();
  } catch (error) {
    const code = error instanceof EmailConfigError ? error.code : "invalid_env";
    console.error("[email] configuration rejected", { code });
    return NextResponse.json(
      { ok: false, reason: "unconfigured" },
      { status: 503 },
    );
  }

  const service = services.find((item) => item.slug === data.service);
  const serviceTitle = service?.title ?? "General enquiry";
  const reference = generateReference();
  const submittedAt = new Date();

  try {
    const result = await sendEnquiry({
      data,
      serviceTitle,
      source: data.source,
      reference,
      submittedAt,
      config,
    });

    return NextResponse.json({
      ok: true,
      reference: result.reference,
      confirmationSent: result.confirmationSent,
    });
  } catch (error) {
    if (error instanceof EmailConfigError) {
      console.error("[email] configuration rejected", { code: error.code });
      return NextResponse.json(
        { ok: false, reason: "unconfigured" },
        { status: 503 },
      );
    }

    if (error instanceof OwnerSendError) {
      return NextResponse.json(
        { ok: false, reason: "send_failed" },
        { status: 502 },
      );
    }

    console.error("[email] unexpected failure", {
      reference,
      code: error instanceof Error ? error.name : "unknown",
    });
    return NextResponse.json(
      { ok: false, reason: "send_failed" },
      { status: 500 },
    );
  }
}
