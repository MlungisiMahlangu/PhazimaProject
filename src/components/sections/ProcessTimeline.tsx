import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/company";
import { getImage } from "@/lib/images";

const phaseStyles = {
  red: { dot: "bg-phase-red", border: "border-phase-red" },
  yellow: { dot: "bg-phase-yellow", border: "border-phase-yellow" },
  blue: { dot: "bg-phase-blue", border: "border-phase-blue" },
} as const;

export function ProcessTimeline() {
  const image = getImage("electrician-distribution-board");

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="How we work"
              title="A clear sequence, from first visit to handover."
              description="No hand-off gaps. The scope is assessed, the work installed, the result tested and the documentation handed over."
            />
            <Reveal className="mt-8">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src={image.src}
                  alt="Electrician working at an orange distribution board"
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                  className="h-auto w-full"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/70 to-transparent" />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-9 border-l border-mist-200 pl-10 md:pl-12">
              {processSteps.map((step, index) => {
                const phase = phaseStyles[step.phase];
                return (
                  <Reveal key={step.title} delay={Math.min(index * 0.05, 0.25)}>
                    <li className="relative">
                      <span
                        className={`absolute top-1 -left-[3.15rem] flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white md:-left-[3.65rem] ${phase.border}`}
                        aria-hidden
                      >
                        <span className={`h-2 w-2 rounded-full ${phase.dot}`} />
                      </span>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display text-xs font-semibold tracking-[0.18em] text-steel-300">
                          STEP 0{index + 1}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-ink-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-500">
                        {step.description}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
