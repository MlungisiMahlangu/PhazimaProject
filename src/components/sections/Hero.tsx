import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, Settings2, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { buttonVariants } from "@/components/ui/button";
import { heroImage } from "@/lib/images";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const trustPoints = [
  { icon: ShieldCheck, label: "Reliable & Safe Solutions" },
  { icon: Settings2, label: "Professional Expertise" },
  { icon: Handshake, label: "Committed to Excellence" },
];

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
        className="object-cover object-[66%_50%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-ink-950/30" />

      <div className="hero-corner z-10" aria-hidden />

      <div className="container-page relative flex min-h-[82svh] items-center py-20 sm:py-24 lg:min-h-[86svh] lg:py-28">
        <div className="max-w-4xl">
          <Reveal delay={0.05}>
            <p className="hero-tag">{site.name}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="mt-7 text-[2.75rem] leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
              Powering Industry.
              <span className="mt-1 block text-safety-400">Connecting Possibilities.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Specialised electrical installations, industrial power solutions, switchboard
              refurbishment and maintenance services.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto",
                )}
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <QuoteButton
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
                aria-label="Request a quote"
              >
                Request a Quote
              </QuoteButton>
            </div>
          </Reveal>

          <Reveal delay={0.36}>
            <ul className="mt-12 flex flex-col gap-4 text-sm font-semibold text-white/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
              {trustPoints.map((point, index) => (
                <li
                  key={point.label}
                  className={cn(
                    "flex items-center gap-2.5",
                    index > 0 && "sm:border-l sm:border-white/25 sm:pl-6",
                    index < trustPoints.length - 1 && "sm:pr-6",
                  )}
                >
                  <point.icon className="h-5 w-5 shrink-0 text-safety-400" aria-hidden />
                  <span className="max-w-[10rem] leading-tight">{point.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
