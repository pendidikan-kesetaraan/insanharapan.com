'use client';

import React from 'react';
import { useSite } from '@/context/SiteContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProgramsSection } from '@/components/sections/ProgramsSection';
import { RequirementsSection } from '@/components/sections/RequirementsSection';
import { FacilitiesSection } from '@/components/sections/FacilitiesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { ArticlesSection } from '@/components/sections/ArticlesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import type { SectionKey } from '@/types/site';

const SECTION_MAP: Record<SectionKey, React.ComponentType> = {
  hero: HeroSection,
  about: AboutSection,
  programs: ProgramsSection,
  requirements: RequirementsSection,
  facilities: FacilitiesSection,
  testimonials: TestimonialsSection,
  pricing: PricingSection,
  articles: ArticlesSection,
  faq: FaqSection,
};

export default function HomePage() {
  const { config } = useSite();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {config.sectionOrder.map((key) => {
          if (!config.sectionVisibility[key]) return null;
          const SectionComponent = SECTION_MAP[key];
          return SectionComponent ? <SectionComponent key={key} /> : null;
        })}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
