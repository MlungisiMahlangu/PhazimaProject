import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";
import { ctaImage } from "@/lib/images";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Image
        src={ctaImage.src}
        alt="Substation and power infrastructure at golden hour"
        fill
        sizes="100vw"
        placeholder="blur"
        blurDataURL={ctaImage.blurDataURL}
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/60" />
      <div className="absolute inset-0 grid-lines opacity-20" />

      <div className="container-page relative py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Start a conversation</p>
          <h2 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.9rem]">
            Need power you can rely on? Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
            Send through the site details and we will assess what is needed, what the
            standard requires and how to phase the work around your operation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full sm:w-auto")}
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={site.phone.href}
              className={cn(
                buttonVariants({ variant: "outlineLight", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone.display}
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outlineLight", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </a>
          </div>
          <p className="mt-6 text-xs text-white/50">
            {site.hoursSummary} · Closed weekends and public holidays
          </p>
        </div>
      </div>
    </section>
  );
}
