"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Phone, Send } from "lucide-react";
import { track } from "@vercel/analytics";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-xl border border-mist-300 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-steel-300 transition-colors focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-safety-500/30";

const labelClass = "mb-1.5 block text-[0.8rem] font-semibold text-ink-700";
const errorClass = "mt-1.5 text-[0.75rem] font-medium text-alert";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorReason, setErrorReason] = useState<string>("");
  const [result, setResult] = useState<{
    reference?: string;
    confirmationSent: boolean;
    email: string;
  } | null>(null);

  const startedAtRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      service: defaultService,
      message: "",
      consent: false,
      website: "",
    },
  });

  const name = useWatch({ control, name: "name" });
  const service = useWatch({ control, name: "service" });
  const message = useWatch({ control, name: "message" });

  const serviceTitle =
    services.find((item) => item.slug === service)?.title ?? "General enquiry";

  const whatsappText = [
    "Hello Phazima Electrical, I would like a quote.",
    name ? `Name: ${name}` : "",
    service ? `Service: ${serviceTitle}` : "",
    message ? `Details: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `${site.whatsapp.href}?text=${encodeURIComponent(whatsappText)}`;

  const onSubmit = async (
    values: ContactFormValues,
    event?: React.BaseSyntheticEvent,
  ) => {
    setErrorReason("");
    const form = event?.target as HTMLFormElement | undefined;
    const formData = form ? new FormData(form) : null;
    const turnstileToken = formData?.get("cf-turnstile-response")?.toString() || undefined;
    const startedAtValue = Number(formData?.get("startedAt") ?? 0);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source: "contact-page",
          ...(Number.isFinite(startedAtValue) && startedAtValue > 0
            ? { startedAt: startedAtValue }
            : {}),
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reason?: string;
        reference?: string;
        confirmationSent?: boolean;
      };

      if (!response.ok || !data.ok) {
        setErrorReason(data.reason ?? "send_failed");
        setStatus("error");
        return;
      }

      track("enquiry_submitted", { source: "contact-page", service: values.service });
      setResult({
        reference: data.reference,
        confirmationSent: Boolean(data.confirmationSent),
        email: values.email,
      });
      reset({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: defaultService,
        message: "",
        consent: false,
        website: "",
        source: "contact-page",
      });
      setStatus("sent");
    } catch {
      setErrorReason("network");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-mist-200 bg-white p-8 outline-none"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-safety-500/15 text-safety-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink-900">
          Message sent.
        </h2>
        {result?.reference ? (
          <p className="mt-3 text-sm text-ink-700">
            Your reference is{" "}
            <strong className="font-semibold text-ink-900">{result.reference}</strong>.
          </p>
        ) : null}
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
          Thank you. Your enquiry has been sent through and we will respond during business
          hours ({site.hoursSummary}). If it is urgent, call or WhatsApp us directly.
        </p>
        {result?.confirmationSent ? (
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
            We&rsquo;ve also sent a confirmation to{" "}
            <strong className="font-semibold text-ink-900">{result.email}</strong>. If you
            don&rsquo;t see it, check your spam or junk folder.
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a
            href={site.phone.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white hover:bg-ink-800"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phone.display}
          </a>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-mist-300 px-5 text-sm font-semibold text-ink-900 hover:bg-mist-50"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setResult(null);
            setStatus("idle");
          }}
          className="mt-6 text-sm font-semibold text-ink-900 underline decoration-safety-500 decoration-2 underline-offset-4 hover:text-safety-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  const unconfigured = errorReason === "unconfigured";
  const rateLimited = errorReason === "rate_limited";
  const verificationFailed = errorReason === "verification";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-mist-200 bg-white p-6 sm:p-8"
    >
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
      {status === "error" ? (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-alert/25 bg-alert/5 p-4 text-sm leading-relaxed text-ink-700"
        >
          <p className="font-semibold text-alert">
            {rateLimited
              ? "Too many messages sent from this connection."
              : verificationFailed
                ? "Please complete the verification check."
                : "The message could not be sent."}
          </p>
          <p className="mt-1 text-ink-600">
            {verificationFailed
              ? "Reload the page and try again, or call, WhatsApp or email us directly and we will assist."
              : unconfigured
                ? "The email service is not configured yet. Please call, WhatsApp or email us directly and we will assist."
                : rateLimited
                  ? "Please wait a few minutes and try again, or contact us directly."
                  : "Please try again, or use the call, WhatsApp or email options alongside this form."}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8rem] font-semibold">
            <a href={site.phone.href} className="text-ink-900 hover:underline">
              Call {site.phone.display}
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-900 hover:underline"
            >
              WhatsApp
            </a>
            <a href={site.emailHref} className="text-ink-900 hover:underline">
              Email
            </a>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(fieldClass, errors.name && "border-alert")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className={errorClass}>
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className={fieldClass}
            {...register("company")}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Contact number"
            className={cn(fieldClass, errors.phone && "border-alert")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className={errorClass}>
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.co.za"
            className={cn(fieldClass, errors.email && "border-alert")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className={errorClass}>
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelClass}>
            Service required
          </label>
          <select
            id="service"
            className={cn(fieldClass, errors.service && "border-alert")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            <option value="">Select a service</option>
            <option value="general">General enquiry</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="service-error" className={errorClass}>
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Project details
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Site location, the work required, and any timing constraints."
            className={cn(fieldClass, "resize-y", errors.message && "border-alert")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p id="message-error" className={errorClass}>
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[0.8rem] leading-relaxed text-ink-600">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-mist-300 accent-safety-500"
              {...register("consent")}
            />
            <span>
              I consent to Phazima Electrical Projects cc using these details to respond to
              this enquiry, as described in the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-ink-900 underline decoration-safety-500 decoration-2 underline-offset-2 hover:text-safety-700"
              >
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p className={errorClass}>{errors.consent.message}</p>
          ) : null}
        </div>
      </div>

      <TurnstileField />

      <p className="mt-5 text-[0.76rem] leading-relaxed text-ink-500">
        We use your details only to respond to your enquiry. See our{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-ink-900 underline decoration-safety-500 decoration-2 underline-offset-2 hover:text-safety-700"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-safety-500 px-6 text-sm font-bold text-ink-900 transition-colors hover:bg-safety-400 disabled:opacity-70"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </button>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-mist-200 pt-5 text-[0.8rem] text-ink-500 sm:flex-row">
        <span>Prefer to talk? We are available {site.hoursSummary}.</span>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-ink-900 hover:text-safety-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          Send this message via WhatsApp
        </a>
      </div>
    </form>
  );
}
