'use client';

import React, { useRef, useState } from 'react';
import { Eye, Monitor, Smartphone, Tablet } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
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

const PREVIEW_SECTION_MAP: Record<SectionKey, React.ComponentType> = {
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

const JUMP_TARGETS: { id: string; label: string }[] = [
  { id: 'beranda', label: 'Hero' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'program', label: 'Program' },
  { id: 'biaya', label: 'Biaya' },
  { id: 'pembayaran', label: 'QRIS' },
  { id: 'faq', label: 'FAQ' },
];

export function AdminLivePreviewPane() {
  const { config } = useSite();
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollPreviewTo = (sectionId: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const target = container.querySelector(`#${sectionId}`) as HTMLElement | null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const frameConfig =
    viewport === 'mobile'
      ? { width: 390, scale: 0.92 }
      : viewport === 'tablet'
        ? { width: 768, scale: 0.68 }
        : { width: 1200, scale: 0.48 };

  return (
    <div className="flex h-[calc(100vh-110px)] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md">
      {/* Top Preview Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#0B1F3A] px-4 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <Eye className="h-4 w-4 text-[#E5C97B]" />
          <span className="text-xs font-bold tracking-wide">
            Live Visual Preview (Real-Time)
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-white/10 p-1">
          {[
            { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
            { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
            { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' },
          ].map((vp) => {
            const Icon = vp.icon;
            const active = viewport === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                onClick={() => setViewport(vp.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  active ? 'bg-[#C9A24D] text-[#071428]' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {vp.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Jump Section Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 font-bold text-slate-500">Lompat ke:</span>
          {JUMP_TARGETS.map((jt) => (
            <button
              key={jt.id}
              type="button"
              onClick={() => scrollPreviewTo(jt.id)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-slate-700 hover:border-[#C9A24D] hover:text-[#0B1F3A]"
            >
              {jt.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          {config.theme.fontDisplay} + {config.theme.fontSans} ({config.theme.fontScalePercent}%)
        </span>
      </div>

      {/* Real Rendered Live Website Canvas */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-auto bg-slate-200/80 p-3"
      >
        <div
          className="mx-auto origin-top overflow-hidden rounded-xl border border-slate-300 shadow-xl transition-all duration-300"
          style={{
            width: `${frameConfig.width}px`,
            transform: `scale(${frameConfig.scale})`,
            transformOrigin: 'top left',
            marginBottom: `-${Math.round((1 - frameConfig.scale) * 100)}%`,
            backgroundColor: 'var(--ihi-page-bg)',
            fontFamily: 'var(--ihi-font-sans)',
          }}
          onClickCapture={(e) => {
            // Prevent accidental full page navigation while inspecting live preview inside Admin
            const anchor = (e.target as HTMLElement).closest('a');
            if (anchor) {
              const href = anchor.getAttribute('href') || '';
              if (href.includes('#')) {
                const hash = href.split('#')[1];
                if (hash) {
                  e.preventDefault();
                  scrollPreviewTo(hash);
                }
              } else {
                e.preventDefault();
              }
            }
          }}
        >
          <Navbar />
          <div>
            {config.sectionOrder.map((key) => {
              if (!config.sectionVisibility[key]) return null;
              const SectionComp = PREVIEW_SECTION_MAP[key];
              return SectionComp ? <SectionComp key={key} /> : null;
            })}
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
}
