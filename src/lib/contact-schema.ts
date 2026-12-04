import { z } from "zod";

// The site ships a strict CSP; zod's JIT parser probes eval, so keep it jitless.
z.config({ jitless: true });

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name")
    .max(120, "Please use a shorter name"),
  company: z.string().trim().max(120, "Please use a shorter company name").optional(),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a phone number")
    .max(30, "Please use a shorter phone number"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address")
    .max(160, "Please use a shorter email address"),
  service: z.string().trim().min(1, "Please select a service"),
  message: z
    .string()
    .trim()
    .min(1, "Please tell us about the project")
    .max(1500, "Please keep the message under 1,500 characters"),
  consent: z
    .boolean()
    .refine((value) => value, { message: "Please accept the privacy policy to continue" }),
  website: z.string().max(0).optional(),
  source: z
    .string()
    .trim()
    .max(80)
    .regex(
      /^(contact-page|quote-modal|service-page:[a-z0-9-]+)$/,
      "Invalid enquiry source",
    )
    .optional(),
  /** Millisecond timestamp captured when the form mounted; used as a time trap. */
  startedAt: z.number().int().nonnegative().optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
