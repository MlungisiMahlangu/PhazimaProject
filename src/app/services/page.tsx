import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { ShieldCheck, FileCheck2, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Electrical Services",
  description:
    "Industrial and commercial electrical services in Springs and Gauteng: installations, switchboard refurbishment, standby power, backup systems, solar, certification, load testing, LV jointing, overhead lines and underground cabling.",
  alternates: { canonical: "/services" },
};

const standards = [
  {
    icon: ShieldCheck,
    title: "SANS 10142-1",
    description:
      "Installations are designed and carried out to the South African wiring code.",
  },
  {
    icon: ClipboardCheck,
    title: "OHS Act",
    description:
      "Work is planned around the Occupational Health and Safety Act and safe isolation.",
  },
  {
    icon: FileCheck2,
    title: "Certification",
    description:
      "Completed work is tested, verified and documented — not simply energised.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Electrical contracting, end to end."
        description="Ten services covering the full life of an industrial or commercial electrical installation — from new work and refurbishment to standby power, testing and certification."
        imageId="industrial-workshop-installation"
        imageAlt="Large workshop interior being wired with new electrical distribution"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">The scope</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              One team for the work that keeps a site running.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Each service below can stand alone, but most projects combine several. The
              advantage is that design, installation, testing and handover stay with the
              same accountable team.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const wide = index === services.length - 1;
              return (
                <Reveal
                  key={service.slug}
                  delay={Math.min(index * 0.04, 0.24)}
                  className={wide ? "xl:col-span-3" : undefined}
                >
                  <ServiceCard
                    service={service}
                    className="h-full"
                    priority={index < 3}
                    wide={wide}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {standards.map(({ icon: Icon, title, description }) => (
            <div key={title} className="border-t border-mist-200 pt-6">
              <Icon className="h-6 w-6 text-safety-700" aria-hidden />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
