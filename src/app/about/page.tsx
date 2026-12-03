import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Wrench, FileCheck2, UserCheck, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { TeamPhoto } from "@/components/sections/TeamPhoto";
import { Reveal } from "@/components/ui/Reveal";
import {
  mission,
  REGISTRATION_LINE,
  SHOW_REGISTRATIONS,
  site,
  vision,
} from "@/data/site";
import { getImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Phazima Electrical Projects cc is an industrial and commercial electrical contractor based in Modder East, Springs, serving the East Rand and greater Gauteng.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Safety before speed",
    description:
      "Isolation, earthing and protective devices are specified properly, not worked around. The installation must be safe to maintain, not only safe to hand over.",
  },
  {
    icon: Wrench,
    title: "Workmanship that lasts",
    description:
      "Correct materials, proper terminations and orderly wiring. A board that can be understood and worked on years later is part of the job.",
  },
  {
    icon: FileCheck2,
    title: "Documented results",
    description:
      "Tests, schedules and certificates are issued for the work we complete, so the installation can be verified and maintained.",
  },
  {
    icon: UserCheck,
    title: "Direct accountability",
    description:
      "The person who assesses the site stays accountable for the work. Decisions do not disappear into a chain of subcontractors.",
  },
];

const facts = [
  { label: "Base", value: "Modder East, Springs" },
  { label: "Focus", value: "Industrial & commercial" },
  { label: "Service area", value: "East Rand & greater Gauteng" },
  { label: "Hours", value: site.hoursSummary },
];

const complianceItems = [
  SHOW_REGISTRATIONS ? REGISTRATION_LINE : null,
  "SANS 10142-1 workmanship",
  "OHS Act safety planning",
  "Tested and documented handover",
].filter((item): item is string => Boolean(item));

export default function AboutPage() {
  const technician = getImage("technician-battery-rack");
  const team = getImage("lv-switchgear-team");
  const board = getImage("electrician-distribution-board");
  const complianceImage = getImage("industrial-workshop-installation");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An electrical contractor built around the work."
        description={`${site.name} is based in Modder East, Springs, and works on industrial, commercial and project installations across Gauteng.`}
        imageId="substation-golden-hour"
        imageAlt="Electrical substation and distribution infrastructure at golden hour"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">The company</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              Electrical work where the standard actually matters.
            </h2>
            <div className="prose-copy mt-5 max-w-2xl">
              <p>
                {site.name} operates from Modder East in Springs. The work is concentrated on
                industrial, commercial and project environments — installations where
                downtime, safety and compliance have real consequences.
              </p>
              <p>
                The scope covers new installations, switchboard refurbishment, standby and
                backup power, solar, overhead lines, cable jointing and civils. Verification,
                load testing and certification are treated as part of the deliverable, not an
                afterthought once the team has left site.
              </p>
              <p>
                The team is kept deliberately focused. That is what allows the person who
                assesses the site to stay accountable for the standard of work delivered.
              </p>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-mist-200 bg-mist-50 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-safety-700" aria-hidden />
              <p className="text-sm leading-relaxed text-ink-600">
                {site.address.line1}, {site.address.line2}, {site.address.city},{" "}
                {site.address.postalCode}. {site.serviceArea}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-mist-200 bg-white">
              <div className="h-1 bg-safety-500" />
              <dl className="divide-y divide-mist-200">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-start justify-between gap-4 px-5 py-4"
                  >
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-500 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-ink-900">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            {SHOW_REGISTRATIONS ? (
              <div className="mt-4 rounded-2xl border border-mist-200 bg-mist-50 p-5">
                {/* TODO: Add a downloadable registration certificate once the client supplies scans. */}
                <p className="flex items-start gap-3 text-sm leading-relaxed text-ink-600">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-safety-700" aria-hidden />
                  {REGISTRATION_LINE}.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex text-sm font-semibold text-safety-700 hover:text-safety-800"
                >
                  Request a site assessment
                </Link>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {mission || vision ? (
        <section className="bg-paper py-16 lg:py-20">
          <div className="container-page grid gap-4 md:grid-cols-2">
            {mission ? (
              <div className="rounded-2xl border border-mist-200 bg-white p-7">
                <span className="eyebrow">Mission</span>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{mission}</p>
              </div>
            ) : null}
            {vision ? (
              <div className="rounded-2xl border border-mist-200 bg-white p-7">
                <span className="eyebrow">Vision</span>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{vision}</p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-ink-900 sm:text-4xl">
            Four things we do not compromise on.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-mist-200 bg-white p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-safety-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <span className="eyebrow">Ownership</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              You deal with the person accountable for the work.
            </h2>
            <div className="prose-copy mt-5">
              <p>
                The company is led by {site.owner}. Site assessments, scope decisions and the
                standard of workmanship stay with the owner — which is why the team stays
                small enough to control directly.
              </p>
              <p>
                That direct line matters on an industrial site. Decisions about shutdowns,
                cable routes, protection settings and certification are made by someone who
                has seen the installation, not relayed through layers of management.
              </p>
            </div>
            <TeamPhoto />
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-2xl">
                <Image
                  quality={90}
                  src={technician.src}
                  alt="Technician working inside a battery and inverter enclosure"
                  width={technician.width}
                  height={technician.height}
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  placeholder="blur"
                  blurDataURL={technician.blurDataURL}
                  className="h-auto w-full"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <Image
                  quality={90}
                  src={team.src}
                  alt="Electrical team in PPE working on a low-voltage switchgear panel"
                  width={team.width}
                  height={team.height}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  placeholder="blur"
                  blurDataURL={team.blurDataURL}
                  className="h-auto w-full"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <Image
                  quality={90}
                  src={board.src}
                  alt="Electrician working at a distribution board"
                  width={board.width}
                  height={board.height}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  placeholder="blur"
                  blurDataURL={board.blurDataURL}
                  className="h-auto w-full"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-500">
              Our people on site: battery and inverter work, LV switchgear and distribution
              boards.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink-900 py-20 text-white lg:py-24">
        <Image
          quality={90}
          src={complianceImage.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/92 to-ink-900/80" />
        <div className="container-page relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow eyebrow-light">Compliance</span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Compliance is part of the deliverable.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-relaxed text-white/65">
              <p>
                Installations are carried out to SANS 10142-1, the South African wiring
                standard, with work planned around the Occupational Health and Safety Act.
                That means correct protection, earthing, isolation and identification — and
                a site that remains safe to work on.
              </p>
              <p>
                Where a Certificate of Compliance applies, the installation is inspected,
                tested and recorded before it is certified. We do not issue certificates for
                work we cannot verify.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ul className="space-y-3">
              {complianceItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-safety-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
