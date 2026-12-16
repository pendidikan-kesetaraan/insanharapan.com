'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function HeroSection() {
  const { config, resolveAssetUrl } = useSite();
  const { hero } = config;
  const waUrl = buildWhatsAppUrl(hero.whatsappNumber, hero.whatsappMessage);
  const heroImg = resolveAssetUrl(hero.heroImageUrl || '/images/hero-study.jpg');
  const heroBgImg = hero.heroBgImageUrl ? resolveAssetUrl(hero.heroBgImageUrl) : '';

  return (
    <section
      id="beranda"
      className="scroll-mt-24 relative overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{
        background: `linear-gradient(135deg, var(--ihi-hero-bg-start) 0%, var(--ihi-hero-bg-end) 100%)`,
      }}
    >
      {heroBgImg ? (
        <div className="pointer-events-none absolute inset-0">
          <img
            src={heroBgImg}
            alt=""
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'var(--ihi-hero-overlay)' }}
          />
        </div>
      ) : null}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--ihi-accent-gold) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0F9D76 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                className="h-[1px] w-9"
                style={{ backgroundColor: 'var(--ihi-hero-eyebrow)' }}
              />
              <span
                className="text-xs font-bold uppercase tracking-[0.22em]"
                style={{
                  color: 'var(--ihi-hero-eyebrow)',
                  fontFamily: 'var(--ihi-font-hero-eyebrow)',
                }}
              >
                {hero.eyebrow} • {hero.brandLine}
              </span>
            </div>

            <div
              className="mb-5 inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--ihi-hero-badge-bg)',
                color: 'var(--ihi-hero-badge-text)',
                border: '1px solid rgba(201,162,77,0.35)',
                fontFamily: 'var(--ihi-font-hero-eyebrow)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{hero.trustBadge}</span>
            </div>

            <h1
              className="text-3xl font-bold leading-[1.16] tracking-tight sm:text-4xl lg:text-[50px]"
              style={{
                color: 'var(--ihi-hero-headline)',
                fontFamily: 'var(--ihi-font-hero-headline)',
              }}
            >
              {hero.headline}
            </h1>

            <p
              className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{
                color: 'var(--ihi-hero-subheadline)',
                fontFamily: 'var(--ihi-font-hero-subheadline)',
              }}
            >
              {hero.subheadline}
            </p>

            {/* Dual High-Converting CTA */}
            <div
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              style={{ fontFamily: 'var(--ihi-font-hero-cta)' }}
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('Contact', { source: 'hero_primary_wa' })}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold tracking-wide shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-hero-primary-bg)',
                  color: 'var(--ihi-hero-primary-text)',
                }}
              >
                <MessageCircle className="h-5 w-5" />
                {hero.primaryCtaLabel}
              </a>

              <Link
                href={hero.secondaryCtaHref}
                onClick={() => trackConversionEvent('InitiateCheckout', { source: 'hero_secondary_daftar' })}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold tracking-wide shadow-gold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-hero-secondary-bg)',
                  color: 'var(--ihi-hero-secondary-text)',
                  border: '1px solid var(--ihi-hero-secondary-border)',
                }}
              >
                {hero.secondaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Indicators Bar */}
            <div
              className="mt-9 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-2"
              style={{ fontFamily: 'var(--ihi-font-hero-trust)' }}
            >
              {hero.trustIndicators.map((indicator, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-sm font-medium"
                  style={{ color: 'var(--ihi-hero-subheadline)' }}
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--ihi-hero-eyebrow)' }}
                  />
                  <span>{indicator}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-luxury-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950/40">
                <img
                  src={heroImg}
                  alt={hero.heroImageAlt}
                  className={`h-full w-full transition-transform duration-700 hover:scale-105 ${
                    hero.heroImageFit === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, transparent 35%, var(--ihi-hero-overlay) 100%)`,
                  }}
                />
                <div
                  className="absolute left-4 top-4 rounded-xl px-3.5 py-2 text-xs font-semibold backdrop-blur-md"
                  style={{
                    backgroundColor: 'var(--ihi-hero-glass-bg)',
                    border: '1px solid var(--ihi-hero-glass-border)',
                    color: 'var(--ihi-hero-glass-text)',
                    fontFamily: 'var(--ihi-font-hero-card-body)',
                  }}
                >
                  {hero.heroImageOverlayText}
                </div>
              </div>

              {/* Luxury Glass Footer Strip on Hero Visual */}
              <div
                className="flex items-center justify-between gap-4 p-5 backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--ihi-hero-glass-bg)',
                  borderTop: '1px solid var(--ihi-hero-glass-border)',
                  color: 'var(--ihi-hero-glass-text)',
                }}
              >
                <div className="min-w-0">
                  <p
                    className="text-base font-bold"
                    style={{ fontFamily: 'var(--ihi-font-hero-card-title)' }}
                  >
                    {hero.heroCardTitle}
                  </p>
                  <p
                    className="mt-0.5 text-xs opacity-85"
                    style={{ fontFamily: 'var(--ihi-font-hero-card-body)' }}
                  >
                    {hero.heroCardSubtitle}
                  </p>
                </div>
                <div
                  className="shrink-0 rounded-xl px-3.5 py-2 text-center"
                  style={{
                    backgroundColor: 'rgba(201,162,77,0.16)',
                    border: '1px solid rgba(201,162,77,0.45)',
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-wider opacity-85"
                    style={{ fontFamily: 'var(--ihi-font-hero-card-body)' }}
                  >
                    {hero.heroCardStatLabel}
                  </div>
                  <div
                    className="text-lg font-bold"
                    style={{
                      color: 'var(--ihi-hero-eyebrow)',
                      fontFamily: 'var(--ihi-font-hero-card-title)',
                    }}
                  >
                    {hero.heroCardStatValue}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
