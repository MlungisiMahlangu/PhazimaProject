import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Photographs from live electrical installations: standby generators, overhead lines, switchboards, solar and battery systems, cable trenches and kiosks across Gauteng.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project gallery"
        title="Real installations, photographed on site."
        description="Generators and changeover panels, overhead line work, switchboard rebuilds, backup batteries, solar, trenches and kiosks — the breadth of commercial and industrial electrical work."
        imageId="substation-golden-hour"
        imageAlt="Electrical substation and power infrastructure at golden hour"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Browse the work</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              Filter by the type of work.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              These are site photographs from completed and in-progress work. Client names
              and project values are not published; the detail is in the installation
              itself.
            </p>
          </div>

          <div className="mt-10">
            <ProjectGallery />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
