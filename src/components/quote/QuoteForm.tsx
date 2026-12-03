"use client";

import { useState } from "react";
import { Loader2, MessageCircle, Phone, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-xl border border-mist-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-steel-300 transition-colors focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-safety-500/30";
const labelClass = "mb-1.5 block text-[0.78rem] font-semibold text-ink-700";
const errorClass = "mt-1.5 text-[0.74rem] font-medium text-alert";

type Props = { defaultService?: string };

export function QuoteForm({ defaultService = "" }: Props) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorReason, setErrorReason] = useState("");

  const {
    register,
    handleSubmit,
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
      consent: undefined,
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setErrorReason("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "quote-modal" }),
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
      setStatus("sent");
    } catch {
      setErrorReason("network");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-1 flex-col justify-center py-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-safety-500/15 text-safety-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
          Request received.
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
          Thank you. We will come back to you during business hours ({site.hoursSummary}).
          If it is urgent, call or WhatsApp us directly.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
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
      </div>
    );
  }

  const rateLimited = errorReason === "rate_limited";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-1 flex-col">
      {status === "error" ? (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-alert/25 bg-alert/5 p-3.5 text-[0.8rem] leading-relaxed text-ink-700"
        >
          <p className="font-semibold text-alert">
            {rateLimited ? "Too many requests from this connection." : "That did not send."}
          </p>
          <p className="mt-1">
            {errorReason === "unconfigured"
              ? "Please call, WhatsApp or email us directly and we will assist."
              : rateLimited
                ? "Please wait a few minutes and try again, or contact us directly."
                : "Please try again, or use the call, WhatsApp or email options below."}
          </p>
        </div>
      ) : null}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            Full name
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(fieldClass, errors.name && "border-alert")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="quote-name-error" className={errorClass}>
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Contact number"
            className={cn(fieldClass, errors.phone && "border-alert")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="quote-phone-error" className={errorClass}>
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="quote-email" className={labelClass}>
            Email
          </label>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.co.za"
            className={cn(fieldClass, errors.email && "border-alert")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="quote-email-error" className={errorClass}>
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="quote-service" className={labelClass}>
            Service
          </label>
          <select
            id="quote-service"
            className={cn(fieldClass, errors.service && "border-alert")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "quote-service-error" : undefined}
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
            <p id="quote-service-error" className={errorClass}>
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className={labelClass}>
            Project details
          </label>
          <textarea
            id="quote-message"
            rows={4}
            placeholder="Site location, the work required, and any timing constraints."
            className={cn(fieldClass, "resize-y", errors.message && "border-alert")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "quote-message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p id="quote-message-error" className={errorClass}>
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="quote-website">Website</label>
          <input
            id="quote-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-safety-500 px-6 text-sm font-bold text-ink-900 transition-colors hover:bg-safety-400 disabled:opacity-70"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
        {isSubmitting ? "Sending…" : "Send quote request"}
      </button>

      <p className="mt-4 text-center text-[0.76rem] leading-relaxed text-ink-500">
        Prefer to talk?{" "}
        <a href={site.phone.href} className="font-semibold text-ink-900 hover:underline">
          {site.phone.display}
        </a>{" "}
        · {site.hoursSummary}.{" "}
        <a
          href={`${site.whatsapp.href}?text=${encodeURIComponent("Hello Phazima Electrical, I would like a quote.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink-900 hover:underline"
        >
          WhatsApp
        </a>
      </p>
    </form>
  );
}
