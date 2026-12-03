import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AboutBand } from "@/components/sections/AboutBand";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Sectors } from "@/components/sections/Sectors";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <AboutBand />
      <ProjectShowcase />
      <ProcessTimeline />
      <Sectors />
      <CtaBand />
    </>
  );
}
