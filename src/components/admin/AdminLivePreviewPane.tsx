'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, Eye, Monitor, QrCode, Smartphone, Tablet, User } from 'lucide-react';
import { useSite, type AdminPreviewPageTarget } from '@/context/SiteContext';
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
import { RegistrationForm } from '@/components/registration/RegistrationForm';
import { sanitizeHtml } from '@/lib/sanitize';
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

const PAGE_TABS: { id: AdminPreviewPageTarget; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'article-detail', label: 'Isi Artikel' },
  { id: 'articles', label: 'Daftar Artikel' },
  { id: 'daftar', label: 'Form Daftar' },
  { id: 'legal', label: 'Halaman Legal' },
];

const HOME_JUMP_TARGETS: { id: string; label: string }[] = [
  { id: 'beranda', label: 'Hero' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'program', label: 'Program' },
  { id: 'biaya', label: 'Biaya' },
  { id: 'pembayaran', label: 'QRIS' },
  { id: 'artikel', label: 'Artikel' },
  { id: 'faq', label: 'FAQ' },
];

export function AdminLivePreviewPane() {
  const {
    config,
    articles,
    resolveAssetUrl,
    previewPageTarget,
    previewSectionAnchor,
    setAdminPreviewFocus,
  } = useSite();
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

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (previewPageTarget === 'home' && previewSectionAnchor) {
      const timer = setTimeout(() => scrollPreviewTo(previewSectionAnchor), 80);
      return () => clearTimeout(timer);
    }
    container.scrollTo({ top: 0, behavior: 'smooth' });
  }, [previewPageTarget, previewSectionAnchor]);

  const frameConfig =
    viewport === 'mobile'
      ? { width: 390, scale: 0.92 }
      : viewport === 'tablet'
        ? { width: 768, scale: 0.68 }
        : { width: 1200, scale: 0.48 };

  const sampleArticle = articles[0];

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

      {/* Multi-Page Switcher & Quick Section Jump Bar */}
      <div className="space-y-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1 font-bold text-slate-500">Halaman:</span>
            {PAGE_TABS.map((pt) => (
              <button
                key={pt.id}
                type="button"
                onClick={() => setAdminPreviewFocus(pt.id, null)}
                className={`rounded-lg px-2.5 py-1 font-bold transition-colors ${
                  previewPageTarget === pt.id
                    ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#C9A24D]'
                }`}
              >
                {pt.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-slate-500">
            Skala {config.theme.fontScalePercent}%
          </span>
        </div>

        {previewPageTarget === 'home' ? (
          <div className="flex flex-wrap items-center gap-1 pt-0.5">
            <span className="mr-1 font-semibold text-slate-400">Section:</span>
            {HOME_JUMP_TARGETS.map((jt) => (
              <button
                key={jt.id}
                type="button"
                onClick={() => scrollPreviewTo(jt.id)}
                className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 hover:border-[#C9A24D] hover:text-[#0B1F3A]"
              >
                {jt.label}
              </button>
            ))}
          </div>
        ) : null}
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
            const anchor = (e.target as HTMLElement).closest('a');
            if (anchor) {
              const href = anchor.getAttribute('href') || '';
              if (href.includes('/artikel/detail')) {
                e.preventDefault();
                setAdminPreviewFocus('article-detail', null);
              } else if (href.includes('/artikel')) {
                e.preventDefault();
                setAdminPreviewFocus('articles', null);
              } else if (href.includes('/daftar')) {
                e.preventDefault();
                setAdminPreviewFocus('daftar', null);
              } else if (href.includes('/kebijakan-privacy') || href.includes('/terms-condition')) {
                e.preventDefault();
                setAdminPreviewFocus('legal', null);
              } else if (href.includes('#')) {
                const hash = href.split('#')[1];
                e.preventDefault();
                if (previewPageTarget !== 'home') {
                  setAdminPreviewFocus('home', hash || null);
                } else if (hash) {
                  scrollPreviewTo(hash);
                }
              } else {
                e.preventDefault();
              }
            }
          }}
        >
          <Navbar />

          {previewPageTarget === 'home' && (
            <div>
              {config.sectionOrder.map((key) => {
                if (!config.sectionVisibility[key]) return null;
                const SectionComp = PREVIEW_SECTION_MAP[key];
                return SectionComp ? <SectionComp key={key} /> : null;
              })}
            </div>
          )}

          {previewPageTarget === 'articles' && (
            <div
              className="mx-auto max-w-6xl px-6 py-12"
              style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
            >
              <div className="mx-auto max-w-2xl text-center">
                <p
                  className="text-xs font-bold uppercase tracking-[0.22em]"
                  style={{ color: 'var(--ihi-accent-gold)' }}
                >
                  {config.articlesSection.eyebrow}
                </p>
                <h1
                  className="mt-3 text-4xl font-bold"
                  style={{
                    color: 'var(--ihi-text-primary)',
                    fontFamily: 'var(--ihi-font-articles-heading)',
                  }}
                >
                  {config.articlesSection.title}
                </h1>
                <p
                  className="mt-3 text-base"
                  style={{ color: 'var(--ihi-text-secondary)' }}
                >
                  {config.articlesSection.subtitle}
                </p>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {articles.map((art) => (
                  <article key={art.id} className="ihi-card flex flex-col overflow-hidden rounded-3xl">
                    <img
                      src={resolveAssetUrl(art.coverImage || '/images/article-future.jpg')}
                      alt={art.title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <span
                        className="w-fit rounded-full px-3 py-1 text-xs font-bold"
                        style={{
                          backgroundColor: 'var(--ihi-card-icon-bg)',
                          color: 'var(--ihi-card-icon-color)',
                        }}
                      >
                        {art.category}
                      </span>
                      <h2
                        className="mt-3 text-xl font-bold"
                        style={{
                          color: 'var(--ihi-text-primary)',
                          fontFamily: 'var(--ihi-font-article-title)',
                        }}
                      >
                        {art.title}
                      </h2>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: 'var(--ihi-text-secondary)' }}
                      >
                        {art.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {previewPageTarget === 'article-detail' && sampleArticle && (
            <div className="mx-auto max-w-4xl px-6 py-12">
              <div
                className="flex flex-wrap items-center gap-3 text-xs"
                style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
              >
                <span
                  className="rounded-full px-3 py-1 font-bold"
                  style={{
                    backgroundColor: 'var(--ihi-card-icon-bg)',
                    color: 'var(--ihi-card-icon-color)',
                  }}
                >
                  {sampleArticle.category}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--ihi-text-muted)' }}>
                  <CalendarDays className="h-3.5 w-3.5" />
                  {sampleArticle.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--ihi-text-muted)' }}>
                  <User className="h-3.5 w-3.5" />
                  {sampleArticle.author}
                </span>
              </div>

              <h1
                className="mt-4 text-3xl font-bold leading-tight sm:text-4xl"
                style={{
                  color: 'var(--ihi-text-primary)',
                  fontFamily: 'var(--ihi-font-article-title)',
                }}
              >
                {sampleArticle.title}
              </h1>

              <div className="mt-6 overflow-hidden rounded-3xl">
                <img
                  src={resolveAssetUrl(sampleArticle.coverImage || '/images/article-future.jpg')}
                  alt={sampleArticle.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="ihi-card mt-8 rounded-3xl p-8">
                <div
                  className="ihi-prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(sampleArticle.contentHtml) }}
                />
              </div>
            </div>
          )}

          {previewPageTarget === 'daftar' && (
            <div className="mx-auto max-w-5xl px-6 py-10">
              <div className="ihi-form-scope mb-6">
                <h1
                  className="ihi-form-heading text-3xl font-bold"
                  style={{
                    color: 'var(--ihi-text-primary)',
                    fontFamily: 'var(--ihi-font-form-heading)',
                  }}
                >
                  Formulir Pendaftaran Online
                </h1>
                <p
                  className="mt-2 text-sm"
                  style={{
                    color: 'var(--ihi-text-secondary)',
                    fontFamily: 'var(--ihi-font-form-label)',
                  }}
                >
                  Preview tampilan halaman pendaftaran siswa beserta panduan pembayaran QRIS.
                </p>
              </div>
              <div className="mb-8">
                <div className="ihi-card mb-4 flex items-center gap-3 rounded-2xl px-5 py-4">
                  <QrCode className="h-5 w-5 text-[#9C7624]" />
                  <span
                    className="text-base font-bold"
                    style={{
                      color: 'var(--ihi-text-primary)',
                      fontFamily: 'var(--ihi-font-qris-heading)',
                    }}
                  >
                    Panduan Pembayaran Melalui QRIS Resmi
                  </span>
                </div>
                <PaymentQrisSection compact />
              </div>
              <div className="ihi-form-scope">
                <RegistrationForm initialPaket="Paket C" />
              </div>
            </div>
          )}

          {previewPageTarget === 'legal' && (
            <div
              className="mx-auto max-w-4xl px-6 py-12"
              style={{ fontFamily: 'var(--ihi-font-legal-body)' }}
            >
              <div className="ihi-card overflow-hidden rounded-3xl">
                <div className="ihi-header-card px-8 py-6">
                  <h1
                    className="text-3xl font-bold"
                    style={{ fontFamily: 'var(--ihi-font-legal-heading)' }}
                  >
                    {config.legal.privacyTitle}
                  </h1>
                  <p className="mt-1 text-xs opacity-80">{config.header.brandTitle}</p>
                </div>
                <div
                  className="ihi-prose ihi-prose-legal p-8"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(config.legal.privacyHtml) }}
                />
              </div>
            </div>
          )}

          <Footer />
        </div>
      </div>
    </div>
  );
}
