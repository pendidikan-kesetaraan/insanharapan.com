'use client';

import React from 'react';
import { BookOpenCheck, Compass, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';

export function AboutSection() {
  const { config, resolveAssetUrl } = useSite();
  const { about } = config;
  const imgSrc = resolveAssetUrl(about.imageUrl || '/images/about-study.jpg');

  const icons = [BookOpenCheck, Compass, Sparkles];

  return (
    <section
      id="tentang"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Framed Visual Card (Header Card + Image + Footer Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="ihi-card overflow-hidden rounded-3xl">
              <div className="ihi-header-card flex items-center justify-between px-6 py-4">
                <span
                  className="text-base font-bold"
                  style={{ fontFamily: 'var(--ihi-font-about-card-title)' }}
                >
                  {about.cardHeaderTitle}
                </span>
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{
                    backgroundColor: 'rgba(201,162,77,0.18)',
                    color: 'var(--ihi-header-card-subtext)',
                    fontFamily: 'var(--ihi-font-about-card-body)',
                  }}
                >
                  {about.cardHeaderBadge}
                </span>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={imgSrc}
                  alt={about.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div
                className="ihi-footer-card px-6 py-4 text-xs font-medium leading-relaxed sm:text-sm"
                style={{ fontFamily: 'var(--ihi-font-about-card-body)' }}
              >
                {about.cardFooterText}
              </div>
            </div>
          </motion.div>

          {/* Verbatim Story & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{
                color: 'var(--ihi-accent-gold)',
                fontFamily: 'var(--ihi-font-about-eyebrow)',
              }}
            >
              {about.eyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                color: 'var(--ihi-text-primary)',
                fontFamily: 'var(--ihi-font-about-heading)',
              }}
            >
              {about.title}
            </h2>

            <div
              className="mt-6 space-y-4 text-base leading-relaxed"
              style={{
                color: 'var(--ihi-text-secondary)',
                fontFamily: 'var(--ihi-font-about-body)',
              }}
            >
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.pillars.map((pillar, idx) => {
                const Icon = icons[idx % icons.length];
                return (
                  <div key={idx} className="ihi-glass-card rounded-2xl p-4">
                    <div
                      className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--ihi-card-icon-bg)',
                        color: 'var(--ihi-card-icon-color)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="text-sm font-bold"
                      style={{
                        color: 'var(--ihi-text-primary)',
                        fontFamily: 'var(--ihi-font-about-card-title)',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{
                        color: 'var(--ihi-text-muted)',
                        fontFamily: 'var(--ihi-font-about-card-body)',
                      }}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
