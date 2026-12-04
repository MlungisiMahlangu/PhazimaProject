import {
  describeSource,
  detailRow,
  EMAIL_COLORS,
  emailButton,
  escapeHtml,
  formatSast,
  isPublicSiteUrl,
  normaliseSaPhone,
  nl2br,
  renderEmailShell,
  sandboxBanner,
  stripHeaderValue,
  truncate,
} from "../shared";

export type OwnerEmailData = {
  reference: string;
  submittedAt: Date;
  name: string;
  company?: string;
  phone: string;
  email: string;
  serviceTitle: string;
  message: string;
  source?: string;
  consent: boolean;
  siteUrl: string;
  sandbox: { enabled: boolean; intendedRecipient: string } | null;
};

export type RenderedEmail = { subject: string; html: string; text: string };

export function renderOwnerEmail(data: OwnerEmailData): RenderedEmail {
  const submitted = formatSast(data.submittedAt);
  const sourceLabel = describeSource(data.source);
  const company = data.company?.trim() || "—";
  const whatsappNumber = normaliseSaPhone(data.phone);
  const safeName = stripHeaderValue(data.name);
  const serviceTitle = stripHeaderValue(data.serviceTitle);
  const first = truncate(safeName.split(/\s+/)[0] ?? safeName, 30);

  const subjectBase = `New enquiry: ${serviceTitle} | ${safeName}`;
  const subject = `${data.sandbox?.enabled ? "[SANDBOX] " : ""}${truncate(subjectBase, 160)}`;

  const replySubject = encodeURIComponent(`Re: Your enquiry ${data.reference}`);
  const replyHref = `mailto:${data.email}?subject=${replySubject}`;
  const telHref = `tel:${whatsappNumber ? `+${whatsappNumber}` : data.phone}`;
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello ${first}, thank you for your enquiry to Phazima Electrical Projects (${data.reference}).`,
      )}`
    : null;

  const actions = [
    emailButton(replyHref, "Reply by email"),
    emailButton(telHref, `Call ${data.phone}`, {
      background: EMAIL_COLORS.navy,
      color: "#ffffff",
    }),
    whatsappHref ? emailButton(whatsappHref, `WhatsApp ${first}`) : "",
  ].join("");

  const contentHtml = `
    <p style="margin:0 0 6px;font-size:11px;line-height:1.4;letter-spacing:1.6px;text-transform:uppercase;font-weight:bold;color:${EMAIL_COLORS.muted};">Website enquiry</p>
    <h1 style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.25;color:${EMAIL_COLORS.navy};">New website enquiry</h1>
    <p style="margin:0 0 20px;font-size:13px;line-height:1.6;color:${EMAIL_COLORS.muted};">Reference <strong style="color:${EMAIL_COLORS.text};">${escapeHtml(data.reference)}</strong> &middot; Received ${escapeHtml(submitted)}</p>

    <div style="background-color:${EMAIL_COLORS.grey};border:1px solid ${EMAIL_COLORS.border};border-radius:8px;padding:6px 16px;margin:0 0 22px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${detailRow("Name", escapeHtml(data.name))}
        ${detailRow("Company", escapeHtml(company))}
        ${detailRow("Phone", `<a href="${escapeHtml(telHref)}" style="color:${EMAIL_COLORS.navy};font-weight:bold;text-decoration:none;">${escapeHtml(data.phone)}</a>`)}
        ${detailRow("Email", `<a href="mailto:${escapeHtml(data.email)}" style="color:${EMAIL_COLORS.navy};text-decoration:underline;">${escapeHtml(data.email)}</a>`)}
        ${detailRow("Service", escapeHtml(serviceTitle))}
        ${detailRow("Message", nl2br(data.message))}
        ${detailRow("Came from", escapeHtml(sourceLabel))}
        ${detailRow("POPIA consent", data.consent ? "Consent given" : "Not given (optional)", { last: true })}
      </table>
    </div>

    <p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:${EMAIL_COLORS.muted};">Reply directly to the customer, or use one of the buttons below.</p>
    ${actions}

    <p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:${EMAIL_COLORS.muted};">
      Sent automatically by the Phazima website. Reply to this email to answer ${escapeHtml(first)} directly.
    </p>
  `;

  const html = renderEmailShell({
    title: `New enquiry ${data.reference}`,
    preheader: `${data.name} — ${serviceTitle} (${data.reference})`,
    logoSrc: isPublicSiteUrl(data.siteUrl) ? `${data.siteUrl}/brand/logo-full-on-dark.png` : "",
    bannerHtml: data.sandbox?.enabled
      ? sandboxBanner(data.sandbox.intendedRecipient)
      : "",
    contentHtml,
    footerHtml: `Sent automatically by the Phazima website${
      isPublicSiteUrl(data.siteUrl)
        ? ` &middot; <a href="${escapeHtml(data.siteUrl)}" style="color:${EMAIL_COLORS.navy};text-decoration:none;">${escapeHtml(data.siteUrl.replace(/^https?:\/\//, ""))}</a>`
        : ""
    }`,
  });

  const text = [
    "New website enquiry",
    `Reference: ${data.reference}`,
    `Received: ${submitted}`,
    "",
    `Name: ${data.name}`,
    `Company: ${company}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service: ${data.serviceTitle}`,
    `Came from: ${sourceLabel}`,
    `POPIA consent: ${data.consent ? "Consent given" : "Not given (optional)"}`,
    "",
    "Message:",
    data.message,
    "",
    "Reply by email:",
    replyHref,
    `Call: ${data.phone}`,
    ...(whatsappHref ? ["WhatsApp:", whatsappHref] : []),
    "",
    "Sent automatically by the Phazima website.",
  ].join("\n");

  return { subject, html, text };
}
