import { NextResponse } from "next/server";
import { getEmailConfig } from "@/lib/env";
import { generateReference } from "@/lib/email/shared";
import { renderOwnerEmail } from "@/lib/email/templates/owner";
import { renderConfirmationEmail } from "@/lib/email/templates/confirmation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not found", { status: 404 });
  }

  const type = new URL(request.url).searchParams.get("type");
  if (type !== "owner" && type !== "confirmation") {
    return new NextResponse("Use ?type=owner or ?type=confirmation", { status: 400 });
  }

  let siteUrl = "http://localhost:3000";
  let sandbox: { enabled: boolean; intendedRecipient: string } | null = null;
  let fromAddress = "onboarding@resend.dev";

  try {
    const config = getEmailConfig();
    siteUrl = config.siteUrl;
    fromAddress = config.fromAddress;
    if (config.sandbox) {
      sandbox = {
        enabled: true,
        intendedRecipient:
          type === "owner"
            ? config.to.join(", ")
            : "the visitor (sample: thabo@example.co.za)",
      };
    }
  } catch {
    // Preview still renders with defaults when the env is incomplete.
  }

  const sample = {
    name: "Thabo Mokoena",
    company: "Highveld Fabrication",
    phone: "082 123 4567",
    email: "thabo@example.co.za",
    serviceTitle: "Standby Power Plants: Installation & Maintenance",
    message:
      "We need a standby generator for our workshop in Brakpan.\nThe main board is in a separate room and the changeover must be automatic.\nPlease advise on a site assessment.",
    source: "service-page:standby-power-plants",
    reference: generateReference(),
    submittedAt: new Date(),
    siteUrl,
    sandbox,
  };

  const rendered =
    type === "owner"
      ? renderOwnerEmail({ ...sample, consent: true })
      : renderConfirmationEmail({ ...sample, fromAddress });

  return new NextResponse(rendered.html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
