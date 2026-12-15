'use client';

import React, { useEffect } from 'react';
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
import { PaymentQrisSection } from '@/components/sections/PaymentQrisSection';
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
  qris: PaymentQrisSection,
  articles: ArticlesSection,
  faq: FaqSection,
};

export default function HomePage() {
  const { config } = useSite();

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const id = window.location.hash.replace('#', '');
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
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
