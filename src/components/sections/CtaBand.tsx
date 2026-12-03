import { Mail, Phone, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 text-white">
      <div className="absolute inset-0 grid-lines opacity-30" aria-hidden />
      <div className="container-page relative flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <Reveal className="flex items-start gap-5">
          <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-white/25 text-safety-400 sm:flex">
            <Zap className="h-7 w-7" fill="currentColor" aria-hidden />
          </span>
          <div>
            <h2 className="text-2xl leading-tight font-bold sm:text-3xl">
              Let&apos;s Power Your Next Project
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Contact us today for professional electrical solutions and a quotation.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={site.phone.href}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-safety-500 px-6 text-sm font-bold text-ink-900 transition-colors hover:bg-safety-400"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {site.phone.display}
          </a>
          <ButtonLink href="/contact" variant="outlineLight" size="lg">
            <Mail className="h-4 w-4" aria-hidden />
            Send an Enquiry
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
