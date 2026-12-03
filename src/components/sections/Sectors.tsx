import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { sectors } from "@/data/company";

export function Sectors() {
  return (
    <section className="bg-cloud py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Where we work"
          title="Sites with real electrical demand."
          description="Industrial, commercial and project environments where safety, uptime and documentation matter."
          align="center"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <Reveal
                key={sector.title}
                delay={Math.min(index * 0.04, 0.2)}
                className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <div className="h-full rounded-2xl border border-mist-200 bg-white p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-safety-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-[0.95rem] leading-snug font-semibold text-ink-900">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-ink-500">
                    {sector.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-ink-500">
          Working on something not listed?{" "}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-semibold text-safety-700 hover:text-safety-800"
          >
            Tell us about the project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
