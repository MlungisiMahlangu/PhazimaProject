import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { CircuitTrace } from "@/components/brand/CircuitTrace";
import { Reveal } from "@/components/ui/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { heroImage } from "@/lib/images";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Image
        src={heroImage.src}
        alt="High-voltage electrical substation at sunset in Gauteng"
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={heroImage.blurDataURL}
        className="object-cover object-[62%_50%] opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      <div className="absolute inset-0 grid-lines opacity-30" />

      <CircuitTrace className="pointer-events-none absolute top-1/4 -right-10 hidden w-[54%] max-w-3xl opacity-50 lg:block" />

      <div className="container-page relative flex min-h-[88svh] items-end pt-36 pb-16 md:items-center md:pt-40 md:pb-24">
        <div className="max-w-3xl">
          <Reveal delay={0.05}>
            <p className="eyebrow eyebrow-light">
              Industrial &amp; commercial electrical contractors
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.3rem]">
              Power you can rely on.
              <span className="mt-1 block text-gradient">Work you can verify.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Electrical installations, switchboards, standby power and certification for
              industrial and commercial sites across Springs and greater Gauteng — carried
              out to SANS 10142-1 and properly documented.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto",
                )}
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
                Call {site.phone.display}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.36}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[0.8rem] font-medium text-white/65">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-300" aria-hidden />
                Registered with ECB &amp; ECA
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-phase-yellow" aria-hidden />
                Registered 2005
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-phase-blue" aria-hidden />
                Springs, Gauteng
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
