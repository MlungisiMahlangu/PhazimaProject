"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Phone, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-xl border border-mist-300 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-steel-300 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15";

const labelClass = "mb-1.5 block text-[0.8rem] font-semibold text-ink-700";
const errorClass = "mt-1.5 text-[0.75rem] font-medium text-brand-600";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorReason, setErrorReason] = useState<string>("");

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

  const onSubmit = async (values: ContactFormValues) => {
    setErrorReason("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reason?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorReason(data.reason ?? "send_failed");
        setStatus("error");
        return;
      }

      reset({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: defaultService,
        message: "",
        consent: false,
        website: "",
      });
      setStatus("sent");
    } catch {
      setErrorReason("network");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-mist-200 bg-white p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink-900">
          Message sent.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
          Thank you. Your enquiry has been sent through and we will respond during business
          hours ({site.hoursSummary}). If it is urgent, call or WhatsApp us directly.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a
            href={site.phone.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white hover:bg-ink-700"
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
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand-600 underline decoration-brand-500/30 underline-offset-4 hover:text-brand-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  const unconfigured = errorReason === "unconfigured";
  const rateLimited = errorReason === "rate_limited";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-mist-200 bg-white p-6 sm:p-8"
    >
      {status === "error" ? (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-brand-500/25 bg-brand-500/5 p-4 text-sm leading-relaxed text-ink-700"
        >
          <p className="font-semibold text-brand-700">
            {rateLimited
              ? "Too many messages sent from this connection."
              : "The message could not be sent."}
          </p>
          <p className="mt-1 text-ink-600">
            {unconfigured
              ? "The email service is not configured yet. Please call, WhatsApp or email us directly and we will assist."
              : rateLimited
                ? "Please wait a few minutes and try again, or contact us directly."
                : "Please try again, or use the call, WhatsApp or email options alongside this form."}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8rem] font-semibold">
            <a href={site.phone.href} className="text-brand-700 hover:underline">
              Call {site.phone.display}
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-700 hover:underline"
            >
              WhatsApp
            </a>
            <a href={site.emailHref} className="text-brand-700 hover:underline">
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
            className={cn(fieldClass, errors.name && "border-brand-500")}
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
            className={cn(fieldClass, errors.phone && "border-brand-500")}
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
            className={cn(fieldClass, errors.email && "border-brand-500")}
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
            className={cn(fieldClass, errors.service && "border-brand-500")}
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
            className={cn(fieldClass, "resize-y", errors.message && "border-brand-500")}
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
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-mist-300 accent-brand-500"
              {...register("consent")}
            />
            <span>
              I consent to Phazima Electrical Projects cc using these details to respond to
              this enquiry, as described in the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-brand-600 underline decoration-brand-500/30 underline-offset-2 hover:text-brand-700"
              >
                privacy policy
              </Link>
              .
            </span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(215,38,61,0.75)] transition-colors hover:bg-brand-600 disabled:opacity-70"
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
          className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          Send this message via WhatsApp
        </a>
      </div>
    </form>
  );
}
