import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="On site"
            title="Work that is already in service."
            description="Generators, lines, boards, batteries and civils — photographs from live installations, not stock imagery."
          />
          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink-900"
          >
            View the full gallery
            <ArrowRight
              className="h-4 w-4 text-safety-700 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>

        <Reveal className="mt-12">
          <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href="/projects"
                className="group relative mb-3 block break-inside-avoid overflow-hidden rounded-xl bg-mist-100 md:mb-4"
              >
                <Image
                  quality={90}
                  src={project.image.src}
                  alt={project.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  placeholder="blur"
                  blurDataURL={project.image.blurDataURL}
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                  <div>
                    <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-safety-300 uppercase">
                      {project.category}
                    </p>
                    <p className="mt-1 text-xs leading-snug font-medium text-white">
                      {project.caption}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80" aria-hidden />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
