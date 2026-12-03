import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhySection } from "@/components/sections/WhySection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Sectors } from "@/components/sections/Sectors";
import { CtaBand } from "@/components/sections/CtaBand";
import { MiniContact } from "@/components/sections/MiniContact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <WhySection />
      <FeaturedProjects />
      <ProcessTimeline />
      <Sectors />
      <CtaBand />
      <MiniContact />
    </>
  );
}
