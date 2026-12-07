import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackToTopButton } from "@/components/shared/BackToTopButton";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { PlatformsSection } from "@/components/sections/PlatformsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { SectorsSection } from "@/components/sections/SectorsSection";

/**
 * Paris Media Lab homepage entry point.
 * Contains Navigation, Hero, Philosophy & Approach, Integrated Platforms,
 * Services, Impact Snapshot, Our Advantages, and Industry Expertise.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--pml-bg)] text-[var(--pml-text-primary)]">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <PlatformsSection />
        <ServicesSection />
        <ImpactSection />
        <AdvantagesSection />
        <SectorsSection />
      </main>
      <SiteFooter />
      <BackToTopButton />
    </div>
  );
}
