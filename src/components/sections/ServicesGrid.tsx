import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesGrid() {
  const featured = services.filter((service) => service.featured);

  return (
    <section className="bg-paper py-20 lg:py-28" id="services">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Electrical work for sites that cannot afford downtime."
            description="One accountable team for installation, refurbishment, standby power, testing and certification — from a single board to a full site distribution."
          />
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink-900"
          >
            View all services
            <ArrowRight
              className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index * 0.05, 0.25)}>
              <ServiceCard service={service} className="h-full" />
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <Link
              href="/services"
              className={cn(
                "group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-ink-950 p-7 text-white",
              )}
            >
              <div className="absolute inset-0 grid-lines opacity-40" />
              <div className="phase-line absolute inset-x-0 top-0" />
              <div className="relative">
                <span className="eyebrow eyebrow-light">Full capability</span>
                <h3 className="mt-4 font-display text-2xl leading-tight font-semibold">
                  Ten services. One standard of workmanship.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Load testing, LV jointing, overhead lines and underground cabling round
                  out the scope.
                </p>
              </div>
              <div className="relative flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Browse all services
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/50 group-hover:bg-white/10">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
