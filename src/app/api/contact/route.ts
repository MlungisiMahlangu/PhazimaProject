import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { isRateLimited } from "@/lib/rate-limit";
import { services } from "@/data/services";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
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

  // Honeypot: accept silently so bots do not learn the check.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { ok: false, reason: "unconfigured" },
      { status: 503 },
    );
  }

  const service = services.find((item) => item.slug === data.service);
  const serviceTitle = service?.title ?? data.service;

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "—"],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Service", serviceTitle],
    ["POPIA consent", data.consent ? "Given" : "Not given"],
    ["Message", data.message],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0a1b3d;line-height:1.6;max-width:640px">
      <h1 style="font-size:20px;margin:0 0 4px">New website enquiry</h1>
      <p style="color:#5b6a83;margin:0 0 20px">Received ${new Date().toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })} (SAST)</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="border-top:1px solid #e1e5ec;padding:10px 12px 10px 0;vertical-align:top;width:140px;font-weight:bold;font-size:13px">${escapeHtml(label)}</td>
            <td style="border-top:1px solid #e1e5ec;padding:10px 0;font-size:14px">${escapeHtml(value).replaceAll("\n", "<br />")}</td>
          </tr>`,
          )
          .join("")}
      </table>
    </div>
  `;

  const text = [
    "New website enquiry",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Received ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Website enquiry — ${serviceTitle}`,
      html,
      text,
    });

    if (result.error) {
      return NextResponse.json({ ok: false, reason: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "send_failed" }, { status: 500 });
  }
}
