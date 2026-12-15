'use client';

import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';

export function TestimonialsSection() {
  const { config, resolveAssetUrl } = useSite();
  const { testimonials } = config;

  return (
    <section
      id="testimoni"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: 'var(--ihi-accent-gold)',
              fontFamily: 'var(--ihi-font-testi-author)',
            }}
          >
            {testimonials.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-testi-heading)',
            }}
          >
            {testimonials.title}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{
              color: 'var(--ihi-text-secondary)',
              fontFamily: 'var(--ihi-font-testi-quote)',
            }}
          >
            {testimonials.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item, idx) => {
            const initials = item.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="ihi-card flex flex-col justify-between overflow-hidden rounded-3xl"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {Array.from({ length: Math.max(1, Math.min(5, item.rating || 5)) }).map(
                        (_, s) => (
                          <Star
                            key={s}
                            className="h-4 w-4 fill-current"
                            style={{ color: 'var(--ihi-accent-gold)' }}
                          />
                        )
                      )}
                    </div>
                    <Quote
                      className="h-7 w-7 opacity-25"
                      style={{ color: 'var(--ihi-accent-gold)' }}
                    />
                  </div>

                  <p
                    className="mt-5 text-sm leading-relaxed sm:text-[15px]"
                    style={{
                      color: 'var(--ihi-text-secondary)',
                      fontFamily: 'var(--ihi-font-testi-quote)',
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Footer Card Author Bar */}
                <div
                  className="ihi-footer-card flex items-center gap-3.5 px-7 py-4"
                  style={{ fontFamily: 'var(--ihi-font-testi-author)' }}
                >
                  {item.avatarUrl ? (
                    <img
                      src={resolveAssetUrl(item.avatarUrl)}
                      alt={item.name}
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-[#C9A24D]/50"
                    />
                  ) : (
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-header-card-bg)',
                        color: 'var(--ihi-header-card-subtext)',
                        fontFamily: 'var(--ihi-font-testi-author)',
                      }}
                    >
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold" style={{ color: 'var(--ihi-text-primary)' }}>
                      {item.name}{' '}
                      <span className="font-normal opacity-75">• {item.age}</span>
                    </div>
                    <div className="truncate text-xs font-medium" style={{ color: 'var(--ihi-accent-gold)' }}>
                      {item.roleTag}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
