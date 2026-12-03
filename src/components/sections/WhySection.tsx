import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { whyPhazima } from "@/data/company";
import { site } from "@/data/site";
import { getImage } from "@/lib/images";

const phaseDot = ["bg-phase-red", "bg-phase-yellow", "bg-phase-blue"];

export function WhySection() {
  const image = getImage("technician-battery-rack");

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28">
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-brand-600/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Phazima"
              title="Direct, accountable, and serious about the standard."
              description="You deal with the person responsible for the work — from the first site visit to the test certificate."
              tone="dark"
            />

            <Reveal className="mt-8">
              <div className="relative overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={image.src}
                  alt="Technician working inside a battery and inverter enclosure"
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/85 to-transparent" />
                <p className="absolute bottom-4 left-4 text-xs font-medium text-white/75">
                  Our team at work on a battery and inverter installation.
                </p>
              </div>
            </Reveal>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
              <p className="text-xs leading-relaxed text-white/60">
                Registered with the Electrical Contracting Board and the Electrical
                Contractors&apos; Association. {site.name} — Reg. {site.regNo}.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {whyPhazima.map((item, index) => (
                <Reveal key={item.title} delay={Math.min(index * 0.05, 0.25)}>
                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full ${phaseDot[index % 3]}`}
                        aria-hidden
                      />
                      <span className="font-display text-xs font-semibold tracking-[0.15em] text-white/35">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.05rem] leading-snug font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
