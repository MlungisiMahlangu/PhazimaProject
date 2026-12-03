import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { serviceIcons } from "@/lib/service-icons";

const homeServiceSlugs = [
  "industrial-commercial-electrical-installation",
  "switchboard-refurbishment-rewiring",
  "standby-power-plants",
  "backup-systems",
  "verification-certification",
  "lv-cable-jointing-termination",
  "overhead-line-construction",
  "solar-installation",
];

export function ServicesGrid() {
  const items = homeServiceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));

  return (
    <section id="services" className="bg-white py-18 lg:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Our services"
            title="Comprehensive Electrical Solutions"
            description="Installation, refurbishment, standby power, testing and certification for industrial and commercial sites."
            align="center"
            className="mx-auto max-w-3xl"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((service, index) => {
            const Icon = serviceIcons[service.slug];
            return (
              <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.24)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group card-hover flex h-full flex-col justify-between gap-6 rounded-xl border border-transparent bg-cloud p-5 hover:border-safety-500 hover:bg-white hover:shadow-[0_18px_44px_-26px_rgba(255,194,14,0.85)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-safety-400 transition-colors duration-300 group-hover:bg-safety-500 group-hover:text-ink-900">
                    {Icon ? <Icon className="h-6 w-6" aria-hidden /> : null}
                  </span>
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-[1.02rem] leading-snug font-semibold text-ink-900">
                      {service.navTitle}
                    </span>
                    <ArrowUpRight
                      className="mb-0.5 h-4 w-4 shrink-0 text-ink-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-900 underline decoration-safety-500 decoration-2 underline-offset-4 hover:text-safety-700"
          >
            See all ten services
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
