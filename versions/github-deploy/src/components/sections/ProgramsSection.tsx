'use client';

import React from 'react';
import { ArrowRight, Check, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { trackConversionEvent } from '@/lib/tracking';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function ProgramsSection() {
  const { config, resolveAssetUrl } = useSite();
  const { programs } = config;

  return (
    <section
      id="program"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg-alt)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro Block */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: 'var(--ihi-accent-gold)',
              fontFamily: 'var(--ihi-font-programs-eyebrow)',
            }}
          >
            {programs.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-programs-heading)',
            }}
          >
            {programs.introTitle}
          </h2>
          <div
            className="mt-5 space-y-3 text-base leading-relaxed"
            style={{
              color: 'var(--ihi-text-secondary)',
              fontFamily: 'var(--ihi-font-programs-intro)',
            }}
          >
            {programs.introParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Subheading */}
        <div className="mt-14 mb-8 flex items-center justify-center gap-4">
          <span className="h-[1px] w-12 opacity-40" style={{ backgroundColor: 'var(--ihi-accent-gold)' }} />
          <h3
            className="text-2xl font-bold"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-programs-heading)',
            }}
          >
            {programs.listTitle}
          </h3>
          <span className="h-[1px] w-12 opacity-40" style={{ backgroundColor: 'var(--ihi-accent-gold)' }} />
        </div>

        {/* 3 Luxury Program Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programs.items.map((prog, idx) => (
            <motion.article
              key={prog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`ihi-card flex flex-col overflow-hidden rounded-3xl ${
                prog.isPopular ? 'ring-2 ring-[#C9A24D]/70' : ''
              }`}
              style={{ fontFamily: 'var(--ihi-font-programs-card-body)' }}
            >
              {/* Header Card */}
              <div className="ihi-header-card px-6 py-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: prog.isPopular
                        ? 'var(--ihi-accent-gold)'
                        : 'rgba(255,255,255,0.12)',
                      color: prog.isPopular ? '#071428' : 'var(--ihi-header-card-subtext)',
                      fontFamily: 'var(--ihi-font-programs-card-body)',
                    }}
                  >
                    {prog.isPopular ? <Star className="h-3 w-3 fill-current" /> : null}
                    {prog.badge}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-medium opacity-90"
                    style={{
                      color: 'var(--ihi-header-card-subtext)',
                      fontFamily: 'var(--ihi-font-programs-card-body)',
                    }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {prog.duration}
                  </span>
                </div>
                <h4
                  className="mt-3 text-2xl font-bold"
                  style={{ fontFamily: 'var(--ihi-font-programs-card-title)' }}
                >
                  {prog.title}
                </h4>
                <p
                  className="mt-1 text-xs opacity-80"
                  style={{ fontFamily: 'var(--ihi-font-programs-card-body)' }}
                >
                  {prog.subtitle}
                </p>
              </div>

              {prog.image ? (
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={resolveAssetUrl(prog.image)}
                    alt={prog.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ) : null}

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: 'var(--ihi-text-secondary)',
                    fontFamily: 'var(--ihi-font-programs-card-body)',
                  }}
                >
                  {prog.description}
                </p>

                <ul
                  className="mt-5 space-y-2.5 border-t pt-5"
                  style={{
                    borderColor: 'var(--ihi-border-color)',
                    fontFamily: 'var(--ihi-font-programs-card-body)',
                  }}
                >
                  {prog.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs font-medium sm:text-sm"
                      style={{ color: 'var(--ihi-text-primary)' }}
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: 'var(--ihi-card-icon-bg)',
                          color: 'var(--ihi-card-icon-color)',
                        }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Card */}
              <div className="ihi-footer-card px-6 py-4">
                <Link
                  href={`/daftar?paket=${encodeURIComponent(prog.level)}`}
                  onClick={() =>
                    trackConversionEvent('ViewProgram', {
                      program: prog.level,
                    })
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: prog.isPopular
                      ? 'var(--ihi-accent-gold)'
                      : 'var(--ihi-footer-card-btn-bg)',
                    color: prog.isPopular ? '#071428' : 'var(--ihi-footer-card-btn-text)',
                    fontFamily: 'var(--ihi-font-programs-card-cta)',
                  }}
                >
                  {prog.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
