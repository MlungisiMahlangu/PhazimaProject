import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/contact-schema";
import { EmailConfigError, type EmailConfig } from "@/lib/env";
import { renderConfirmationEmail } from "./templates/confirmation";
import { renderOwnerEmail } from "./templates/owner";

export class OwnerSendError extends Error {
  readonly code: string;

  constructor(code: string) {
    super("The enquiry could not be delivered to the business.");
    this.name = "OwnerSendError";
    this.code = code;
  }
}

export type EnquiryContext = {
  data: ContactFormValues;
  serviceTitle: string;
  source?: string;
  reference: string;
  submittedAt: Date;
  config: EmailConfig;
};

export type SendEnquiryResult = {
  reference: string;
  confirmationSent: boolean;
  devLogged: boolean;
  ownerMessageId?: string;
  confirmationMessageId?: string;
};

type EmailPayload = Parameters<Resend["emails"]["send"]>[0];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function deliver(
  resend: Resend,
  payload: EmailPayload,
  idempotencyKey: string,
): Promise<{ id?: string; errorCode?: string }> {
  let result = await resend.emails.send(payload, { idempotencyKey });

  if (result.error?.statusCode === 429) {
    await sleep(700);
    result = await resend.emails.send(payload, { idempotencyKey });
  }

  if (result.error) {
    return { errorCode: result.error.name ?? "send_error" };
  }

  return { id: result.data?.id };
}

async function writeDevPreviews(reference: string, html: string, text: string) {
  const directory = path.join(process.cwd(), ".email-previews");
  await mkdir(directory, { recursive: true });
  const safeReference = reference.replace(/[^A-Za-z0-9-]/g, "");
  const htmlFile = path.join(directory, `${safeReference}.html`);
  const textFile = path.join(directory, `${safeReference}.txt`);
  await Promise.all([writeFile(htmlFile, html, "utf8"), writeFile(textFile, text, "utf8")]);
  return { htmlFile, textFile };
}

/**
 * Send the owner notification first, then the visitor confirmation.
 *
 * The owner email is the delivery of record: if it fails the caller must report
 * a failure. A failed confirmation is logged and ignored.
 */
export async function sendEnquiry({
  data,
  serviceTitle,
  source,
  reference,
  submittedAt,
  config,
}: EnquiryContext): Promise<SendEnquiryResult> {
  const owner = renderOwnerEmail({
    reference,
    submittedAt,
    name: data.name,
    company: data.company,
    phone: data.phone,
    email: data.email,
    serviceTitle,
    message: data.message,
    source,
    consent: Boolean(data.consent),
    siteUrl: config.siteUrl,
    sandbox: config.sandbox
      ? { enabled: true, intendedRecipient: config.to.join(", ") }
      : null,
  });

  const confirmation = renderConfirmationEmail({
    reference,
    submittedAt,
    name: data.name,
    email: data.email,
    serviceTitle,
    siteUrl: config.siteUrl,
    fromAddress: config.fromAddress,
    sandbox: config.sandbox
      ? { enabled: true, intendedRecipient: data.email }
      : null,
  });

  // Local development without a key: render to disk so templates can be inspected.
  if (!config.apiKey) {
    if (config.nodeEnv !== "development") {
      throw new EmailConfigError(
        "missing_key",
        "RESEND_API_KEY is not set. Email delivery is disabled.",
      );
    }

    const [ownerFiles, confirmationFiles] = await Promise.all([
      writeDevPreviews(`${reference}-owner`, owner.html, owner.text),
      writeDevPreviews(`${reference}-confirmation`, confirmation.html, confirmation.text),
    ]);

    console.info("[email] dev fallback: RESEND_API_KEY missing, previews written", {
      reference,
      subject: owner.subject,
      ownerFiles,
      confirmationFiles,
    });

    return { reference, confirmationSent: false, devLogged: true };
  }

  const resend = new Resend(config.apiKey);

  const ownerResult = await deliver(
    resend,
    {
      from: config.from,
      to: config.sandbox ? [config.sandboxRecipient] : config.to,
      bcc: config.sandbox || config.bcc.length === 0 ? undefined : config.bcc,
      replyTo: data.email,
      subject: owner.subject,
      html: owner.html,
      text: owner.text,
    },
    `${reference}-owner`,
  );

  if (ownerResult.errorCode) {
    console.error("[email] owner notification failed", {
      reference,
      code: ownerResult.errorCode,
    });
    throw new OwnerSendError(ownerResult.errorCode);
  }

  if (!config.confirmationEnabled) {
    return {
      reference,
      confirmationSent: false,
      devLogged: false,
      ownerMessageId: ownerResult.id,
    };
  }

  const confirmationResult = await deliver(
    resend,
    {
      from: config.from,
      to: config.sandbox ? [config.sandboxRecipient] : [data.email],
      replyTo: config.sandbox ? config.sandboxRecipient : config.replyTo,
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text,
    },
    `${reference}-confirm`,
  );

  if (confirmationResult.errorCode) {
    // The owner already has the enquiry, so this must never fail the request.
    console.warn("[email] confirmation failed", {
      reference,
      code: confirmationResult.errorCode,
    });
    return {
      reference,
      confirmationSent: false,
      devLogged: false,
      ownerMessageId: ownerResult.id,
    };
  }

  return {
    reference,
    confirmationSent: true,
    devLogged: false,
    ownerMessageId: ownerResult.id,
    confirmationMessageId: confirmationResult.id,
  };
}
