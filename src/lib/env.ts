import { z } from "zod";

/**
 * Server-only environment configuration for transactional email.
 *
 * Imported exclusively from route handlers and scripts. Never import this into
 * a client component: it reads private keys.
 */

const stringValue = z.string().trim();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  RESEND_API_KEY: stringValue.optional(),
  CONTACT_FROM_EMAIL: stringValue
    .min(1, "CONTACT_FROM_EMAIL is required")
    .default("Phazima Electrical <onboarding@resend.dev>"),
  CONTACT_TO_EMAIL: stringValue
    .min(1, "CONTACT_TO_EMAIL is required")
    .default("phazimaelectpro@vodamail.co.za"),
  CONTACT_BCC_EMAIL: stringValue.optional(),
  CONTACT_REPLY_TO: stringValue.optional(),
  EMAIL_SANDBOX: stringValue.optional(),
  EMAIL_SANDBOX_RECIPIENT: stringValue.optional(),
  SEND_CONFIRMATION_EMAIL: stringValue.optional(),
  NEXT_PUBLIC_SITE_URL: stringValue.optional(),
});

export class EmailConfigError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "EmailConfigError";
    this.code = code;
  }
}

export type EmailConfig = {
  apiKey?: string;
  from: string;
  fromAddress: string;
  to: string[];
  bcc: string[];
  replyTo: string;
  sandbox: boolean;
  sandboxRecipient: string;
  confirmationEnabled: boolean;
  siteUrl: string;
  nodeEnv: "development" | "test" | "production";
};

function splitAddresses(value?: string): string[] {
  return (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseAddress(value: string): string {
  const match = value.match(/<([^>]+)>/);
  return (match?.[1] ?? value).trim();
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Parse and validate email configuration for the current request.
 *
 * Throws `EmailConfigError` with a safe message (never containing a secret)
 * when the configuration cannot be used. Callers should translate that into an
 * `unconfigured` response.
 */
export function getEmailConfig(): EmailConfig {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new EmailConfigError(
      "invalid_env",
      issue ? `Invalid email environment: ${issue.path.join(".")} ${issue.message}` : "Invalid email environment",
    );
  }

  const env = parsed.data;
  const sandbox = (env.EMAIL_SANDBOX ?? "true").toLowerCase() !== "false";
  const sandboxRecipient = (env.EMAIL_SANDBOX_RECIPIENT ?? "").trim();
  const to = splitAddresses(env.CONTACT_TO_EMAIL);
  const bcc = splitAddresses(env.CONTACT_BCC_EMAIL);
  const replyTo = (env.CONTACT_REPLY_TO ?? "").trim() || to[0] || "";
  const fromAddress = parseAddress(env.CONTACT_FROM_EMAIL);

  if (sandbox && !isEmail(sandboxRecipient)) {
    throw new EmailConfigError(
      "sandbox_recipient_missing",
      "EMAIL_SANDBOX is on but EMAIL_SANDBOX_RECIPIENT is not a valid address.",
    );
  }

  if (!sandbox) {
    if (fromAddress.endsWith("resend.dev")) {
      throw new EmailConfigError(
        "live_sender_unverified",
        "Live mode is enabled but CONTACT_FROM_EMAIL still uses onboarding@resend.dev. Verify a domain in Resend and use an address on it before disabling sandbox mode.",
      );
    }
    if (!isEmail(fromAddress)) {
      throw new EmailConfigError(
        "invalid_from",
        "CONTACT_FROM_EMAIL does not contain a valid sender address.",
      );
    }
    if (to.length === 0 || !to.every(isEmail)) {
      throw new EmailConfigError(
        "invalid_recipient",
        "CONTACT_TO_EMAIL must contain at least one valid address in live mode.",
      );
    }
    if (replyTo && !isEmail(replyTo)) {
      throw new EmailConfigError(
        "invalid_reply_to",
        "CONTACT_REPLY_TO is not a valid address.",
      );
    }
  }

  return {
    apiKey: env.RESEND_API_KEY || undefined,
    from: env.CONTACT_FROM_EMAIL,
    fromAddress,
    to,
    bcc,
    replyTo,
    sandbox,
    sandboxRecipient,
    confirmationEnabled: (env.SEND_CONFIRMATION_EMAIL ?? "true").toLowerCase() !== "false",
    siteUrl: (env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
    nodeEnv: env.NODE_ENV,
  };
}

export function isTurnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY?.trim());
}
