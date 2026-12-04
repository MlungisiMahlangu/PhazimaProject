import { site } from "@/data/site";
import {
  detailRow,
  EMAIL_COLORS,
  emailButton,
  escapeHtml,
  firstNameOf,
  formatSast,
  isPublicSiteUrl,
  renderEmailShell,
  sandboxBanner,
  stripHeaderValue,
} from "../shared";

export type ConfirmationEmailData = {
  reference: string;
  submittedAt: Date;
  name: string;
  email: string;
  serviceTitle: string;
  siteUrl: string;
  fromAddress: string;
  sandbox: { enabled: boolean; intendedRecipient: string } | null;
};

export type RenderedConfirmation = { subject: string; html: string; text: string };

export function renderConfirmationEmail(data: ConfirmationEmailData): RenderedConfirmation {
  const first = firstNameOf(stripHeaderValue(data.name));
  const serviceTitle = stripHeaderValue(data.serviceTitle);
  const submitted = formatSast(data.submittedAt);
  const publicSite = isPublicSiteUrl(data.siteUrl);
  const websiteLine = publicSite
    ? `<br>
      <a href="${escapeHtml(data.siteUrl)}" style="color:${EMAIL_COLORS.navy};text-decoration:underline;">${escapeHtml(data.siteUrl.replace(/^https?:\/\//, ""))}</a>`
    : "";
  const whatsappHref = `${site.whatsapp.href}?text=${encodeURIComponent(
    `Hello Phazima Electrical, I have an enquiry (${data.reference}).`,
  )}`;

  const subjectBase = "We've received your enquiry | Phazima Electrical Projects";
  const subject = `${data.sandbox?.enabled ? "[SANDBOX] " : ""}${subjectBase}`;

  const contentHtml = `
    <h1 style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.3;color:${EMAIL_COLORS.navy};">Hi ${escapeHtml(first)},</h1>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:${EMAIL_COLORS.text};">Thank you for contacting Phazima Electrical Projects.</p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.65;color:${EMAIL_COLORS.text};">We&rsquo;ve received your enquiry about <strong>${escapeHtml(serviceTitle)}</strong> and one of our team will get back to you during business hours (${escapeHtml(site.hoursSummary)}).</p>

    <div style="background-color:${EMAIL_COLORS.grey};border:1px solid ${EMAIL_COLORS.border};border-radius:8px;padding:6px 16px;margin:0 0 22px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${detailRow("Reference", `<strong style="color:${EMAIL_COLORS.navy};">${escapeHtml(data.reference)}</strong>`)}
        ${detailRow("Service", escapeHtml(serviceTitle))}
        ${detailRow("Submitted", escapeHtml(submitted), { last: true })}
      </table>
    </div>

    <p style="margin:0 0 12px;font-size:14px;line-height:1.65;color:${EMAIL_COLORS.text};">If it&rsquo;s urgent, call or WhatsApp us on <strong>${escapeHtml(site.phone.display)}</strong>.</p>
    ${emailButton(site.phone.href, `Call ${site.phone.display}`)}
    ${emailButton(whatsappHref, "WhatsApp us", {
      background: EMAIL_COLORS.navy,
      color: "#ffffff",
    })}

    <p style="margin:16px 0 0;font-size:12px;line-height:1.6;color:${EMAIL_COLORS.muted};">
      Please check your junk or spam folder if you don&rsquo;t hear from us, and add
      <strong style="color:${EMAIL_COLORS.text};">${escapeHtml(data.fromAddress)}</strong> to your contacts.
    </p>

    <p style="margin:22px 0 4px;font-size:15px;line-height:1.65;color:${EMAIL_COLORS.text};">Kind regards,</p>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.65;font-weight:bold;color:${EMAIL_COLORS.navy};">Phazima Electrical Projects</p>
    <p style="margin:0;font-size:13px;line-height:1.7;color:${EMAIL_COLORS.muted};">
      ${escapeHtml(site.phone.display)}<br>
      <a href="${escapeHtml(site.emailHref)}" style="color:${EMAIL_COLORS.navy};text-decoration:underline;">${escapeHtml(site.email)}</a><br>
      ${escapeHtml(site.address.line1)}, ${escapeHtml(site.address.line2)}<br>
      ${escapeHtml(site.address.city)}, ${escapeHtml(site.address.postalCode)}${websiteLine}
    </p>
  `;

  const html = renderEmailShell({
    title: "We've received your enquiry",
    preheader: `Your enquiry reference is ${data.reference}.`,
    logoSrc: publicSite ? `${data.siteUrl}/brand/logo-full-on-dark.png` : "",
    bannerHtml: data.sandbox?.enabled
      ? sandboxBanner(data.sandbox.intendedRecipient)
      : "",
    contentHtml,
    footerHtml: `This is an automated confirmation of your enquiry ${escapeHtml(data.reference)}. Please do not reply to this message if you think you received it in error.`,
  });

  const text = [
    `Hi ${first},`,
    "",
    "Thank you for contacting Phazima Electrical Projects.",
    "",
    `We've received your enquiry about ${serviceTitle} and one of our team will get back to you during business hours (${site.hoursSummary}).`,
    "",
    `Reference: ${data.reference}`,
    `Service: ${serviceTitle}`,
    `Submitted: ${submitted}`,
    "",
    `If it's urgent, call or WhatsApp us on ${site.phone.display}.`,
    `Call: ${site.phone.href}`,
    `WhatsApp: ${whatsappHref}`,
    "",
    `Please check your junk or spam folder if you don't hear from us, and add ${data.fromAddress} to your contacts.`,
    "",
    "Kind regards,",
    "Phazima Electrical Projects",
    site.phone.display,
    site.email,
    `${site.address.line1}, ${site.address.line2}`,
    `${site.address.city}, ${site.address.postalCode}`,
    ...(publicSite ? [data.siteUrl.replace(/^https?:\/\//, "")] : []),
    "",
    `This is an automated confirmation of your enquiry ${data.reference}.`,
  ].join("\n");

  return { subject, html, text };
}
