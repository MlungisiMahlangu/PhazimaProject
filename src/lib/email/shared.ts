import { services } from "@/data/services";

export const EMAIL_COLORS = {
  navy: "#0A1B3D",
  navySoft: "#12294F",
  yellow: "#FFC20E",
  grey: "#F1F4F9",
  border: "#DDE4EE",
  text: "#12213C",
  muted: "#5B6A83",
} as const;

const UNIQUE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Remove CR/LF and control characters from anything used in a header. */
export function stripHeaderValue(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

export function truncate(value: string, max: number): string {
  const clean = value.trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export function firstNameOf(name: string): string {
  return truncate(name.trim().split(/\s+/)[0] ?? "there", 40) || "there";
}

export function nl2br(value: string): string {
  return escapeHtml(value).replaceAll("\r\n", "\n").replaceAll("\n", "<br />");
}

const SAST = "Africa/Johannesburg";

export function formatSast(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-ZA", {
    timeZone: SAST,
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return `${formatted} (SAST)`;
}

function johannesburgDateParts(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SAST,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}${get("month")}${get("day")}`;
}

/** Example: PEP-20261204-K7X2 */
export function generateReference(date = new Date()): string {
  let suffix = "";
  for (let index = 0; index < 4; index += 1) {
    suffix += UNIQUE_ALPHABET[Math.floor(Math.random() * UNIQUE_ALPHABET.length)];
  }
  return `PEP-${johannesburgDateParts(date)}-${suffix}`;
}

/**
 * Normalise a South African number to international digits for wa.me.
 * Returns null when the number cannot be relied on, so a broken link is never sent.
 */
export function normaliseSaPhone(raw: string): string | null {
  let digits = raw.replace(/[^\d+]/g, "");
  digits = digits.replace(/(?!^)\+/g, "");

  if (digits.startsWith("+")) digits = digits.slice(1);
  if (digits.startsWith("0027")) digits = digits.slice(2);

  if (digits.startsWith("27")) {
    return /^27\d{9}$/.test(digits) ? digits : null;
  }
  if (digits.startsWith("0")) {
    const international = `27${digits.slice(1)}`;
    return /^27\d{9}$/.test(international) ? international : null;
  }
  return null;
}

export type EnquirySource =
  | "contact-page"
  | "quote-modal"
  | `service-page:${string}`
  | string;

export function describeSource(source?: string): string {
  if (!source || source === "contact-page") return "Contact page";
  if (source === "quote-modal") return "Quote pop-up";
  if (source.startsWith("service-page:")) {
    const slug = source.slice("service-page:".length);
    const service = services.find((item) => item.slug === slug);
    return `Service page — ${service?.navTitle ?? slug}`;
  }
  return "Website";
}

/** Local origins cannot serve the logo or a clickable website link in an inbox. */
export function isPublicSiteUrl(url: string): boolean {
  return !/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(url);
}

export function emailButton(
  href: string,
  label: string,
  options: { background?: string; color?: string } = {},
): string {
  const background = options.background ?? EMAIL_COLORS.yellow;
  const color = options.color ?? EMAIL_COLORS.navy;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 10px;border-collapse:separate;">
    <tr>
      <td align="center" bgcolor="${background}" style="border-radius:6px;">
        <a href="${escapeHtml(href)}" target="_blank" rel="noopener" style="display:block;padding:13px 20px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.3;font-weight:bold;color:${color};text-decoration:none;border-radius:6px;">${escapeHtml(label)}</a>
      </td>
    </tr>
  </table>`;
}

type ShellOptions = {
  title: string;
  preheader: string;
  logoSrc: string;
  bannerHtml?: string;
  contentHtml: string;
  footerHtml: string;
};

export function renderEmailShell({
  title,
  preheader,
  logoSrc,
  bannerHtml = "",
  contentHtml,
  footerHtml,
}: ShellOptions): string {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light only">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${EMAIL_COLORS.grey};">
  <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${EMAIL_COLORS.grey};">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:10px;border:1px solid ${EMAIL_COLORS.border};font-family:Arial,Helvetica,sans-serif;">
          <tr>
            <td bgcolor="${EMAIL_COLORS.navy}" style="background-color:${EMAIL_COLORS.navy};padding:22px 24px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="44" valign="middle">
                    ${
                      logoSrc
                        ? `<img src="${escapeHtml(logoSrc)}" width="44" height="44" alt="Phazima Electrical Projects logo" style="display:block;width:44px;height:44px;border:0;outline:none;text-decoration:none;">`
                        : ""
                    }
                  </td>
                  <td valign="middle" style="padding-left:12px;font-family:Georgia,'Times New Roman',serif;">
                    <div style="font-size:20px;line-height:1.1;font-weight:bold;letter-spacing:2px;color:#ffffff;">PHAZIMA</div>
                    <div style="padding-top:5px;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.2;letter-spacing:2.4px;color:rgba(255,255,255,0.66);text-transform:uppercase;">Electrical Projects cc</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td bgcolor="${EMAIL_COLORS.yellow}" style="background-color:${EMAIL_COLORS.yellow};height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>
          ${bannerHtml}
          <tr>
            <td style="padding:26px 24px 8px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${EMAIL_COLORS.text};">
              ${contentHtml}
            </td>
          </tr>
          <tr>
            <td bgcolor="${EMAIL_COLORS.grey}" style="background-color:${EMAIL_COLORS.grey};padding:18px 24px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:${EMAIL_COLORS.muted};">
              ${footerHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function sandboxBanner(intendedRecipient: string): string {
  return `<tr>
    <td bgcolor="#FFF7D6" style="background-color:#FFF7D6;border-left:4px solid ${EMAIL_COLORS.yellow};padding:12px 20px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.55;color:#6B4D00;">
      <strong>SANDBOX MODE:</strong> in live mode this email would go to: ${escapeHtml(intendedRecipient)}
    </td>
  </tr>`;
}

export function detailRow(label: string, valueHtml: string, options: { last?: boolean } = {}): string {
  return `<tr>
    <td valign="top" style="padding:11px 14px 11px 0;width:132px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.45;font-weight:bold;color:${EMAIL_COLORS.muted};border-bottom:${options.last ? "0" : `1px solid ${EMAIL_COLORS.border}`};">${escapeHtml(label)}</td>
    <td valign="top" style="padding:11px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:${EMAIL_COLORS.text};border-bottom:${options.last ? "0" : `1px solid ${EMAIL_COLORS.border}`};">${valueHtml}</td>
  </tr>`;
}
