import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/button";
import { getProject } from "@/data/projects";

const showcase = [
  { id: "standby-generator-canopy", title: "Standby Power Plants" },
  { id: "switchboard-rewiring", title: "Industrial Installations" },
  { id: "overhead-line-pole", title: "Overhead Line Construction" },
  { id: "solar-inverter-wall", title: "Solar Installations" },
];

export function ProjectShowcase() {
  return (
    <section className="bg-cloud py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our projects"
          title="Showcasing Our Work"
          description="A selection of live installations across standby power, industrial sites, overhead lines and solar backup."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {showcase.map((item, index) => {
            const project = getProject(item.id);
            if (!project) return null;
            return (
              <Reveal key={item.id} delay={Math.min(index * 0.05, 0.2)}>
                <Link
                  href="/projects"
                  className="group block overflow-hidden rounded-xl border border-mist-200 bg-white transition-colors duration-300 hover:border-safety-500"
                >
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      quality={90}
                      src={project.image.src}
                      alt={project.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      placeholder="blur"
                      blurDataURL={project.image.blurDataURL}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                    />
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink-900/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 bg-ink-900 px-4 py-3.5">
                    <h3 className="font-display text-[0.82rem] leading-snug font-semibold text-white">
                      {item.title}
                    </h3>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-safety-500" aria-hidden />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/projects" variant="dark" size="lg">
            View More Projects
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
