'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function PricingSection() {
  const { config } = useSite();
  const { pricing } = config;
  const waUrl = buildWhatsAppUrl(
    config.hero.whatsappNumber,
    'Halo Admin Insan Harapan Indonesia, saya ingin menanyakan detail Biaya Investasi Pendidikan promo Gelombang 1.'
  );

  return (
    <section
      id="biaya"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg-alt)' }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: 'var(--ihi-accent-gold)',
              fontFamily: 'var(--ihi-font-pricing-body)',
            }}
          >
            {pricing.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-pricing-heading)',
            }}
          >
            {pricing.title}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="ihi-card mt-10 overflow-hidden rounded-3xl"
        >
          {/* Luxury Header Card */}
          <div className="ihi-header-card px-6 py-7 text-center sm:px-10">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em]"
              style={{
                backgroundColor: 'var(--ihi-accent-gold)',
                color: '#071428',
                fontFamily: 'var(--ihi-font-pricing-body)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {pricing.badgeText}
            </span>
            <p
              className="mt-4 text-xl font-bold sm:text-2xl"
              style={{ fontFamily: 'var(--ihi-font-pricing-heading)' }}
            >
              {pricing.promoHeadline}
            </p>
          </div>

          {/* Pricing Body */}
          <div
            className="p-7 text-center sm:p-10"
            style={{ fontFamily: 'var(--ihi-font-pricing-body)' }}
          >
            <div className="flex flex-col items-center justify-center">
              <span
                className="text-lg font-semibold line-through opacity-55 sm:text-xl"
                style={{
                  color: 'var(--ihi-text-muted)',
                  fontFamily: 'var(--ihi-font-pricing-amount)',
                }}
              >
                {pricing.normalPrice}
              </span>
              <div
                className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl"
                style={{
                  color: 'var(--ihi-text-primary)',
                  fontFamily: 'var(--ihi-font-pricing-amount)',
                }}
              >
                {pricing.promoPrice}
              </div>
              <p
                className="mt-2 text-xs font-medium italic sm:text-sm"
                style={{
                  color: 'var(--ihi-text-muted)',
                  fontFamily: 'var(--ihi-font-pricing-body)',
                }}
              >
                {pricing.footnote}
              </p>
            </div>

            {/* Included Benefits Glass Box */}
            <div
              className="ihi-glass-card mx-auto mt-8 max-w-2xl rounded-2xl p-5 text-left sm:p-6"
              style={{ fontFamily: 'var(--ihi-font-pricing-body)' }}
            >
              <ul className="space-y-3">
                {pricing.includedItems.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: 'var(--ihi-accent-gold)' }}
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              className="mt-7 text-sm"
              style={{
                color: 'var(--ihi-text-secondary)',
                fontFamily: 'var(--ihi-font-pricing-body)',
              }}
            >
              {pricing.ctaIntroText}
            </p>

            <div
              className="mt-4 flex flex-col justify-center gap-3.5 sm:flex-row"
              style={{ fontFamily: 'var(--ihi-font-pricing-cta)' }}
            >
              <Link
                href={pricing.ctaButtonHref}
                onClick={() => trackConversionEvent('InitiateCheckout', { source: 'pricing_cta' })}
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold tracking-wider shadow-gold transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-primary-btn-bg)',
                  color: 'var(--ihi-primary-btn-text)',
                }}
              >
                {pricing.ctaButtonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('Contact', { source: 'pricing_wa' })}
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-wa-btn-bg)',
                  color: 'var(--ihi-wa-btn-text)',
                }}
              >
                <MessageCircle className="h-4 w-4" />
                {pricing.secondaryCtaLabel}
              </a>
            </div>
          </div>

          {/* Footer Card */}
          <div
            className="ihi-footer-card px-6 py-4 text-center text-xs font-medium"
            style={{ fontFamily: 'var(--ihi-font-pricing-body)' }}
          >
            Pendaftaran dilakukan 100% online • Upload dokumen persyaratan dan pantau status langsung di Portal Siswa
          </div>
        </motion.div>
      </div>
    </section>
  );
}
