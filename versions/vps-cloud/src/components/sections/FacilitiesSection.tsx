'use client';

import React from 'react';
import { Award, BookOpen, Check, Clock, Laptop, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import type { FacilityItem } from '@/types/site';

const ICON_MAP: Record<FacilityItem['icon'], React.ComponentType<{ className?: string }>> = {
  laptop: Laptop,
  book: BookOpen,
  users: Users,
  award: Award,
  shield: ShieldCheck,
  clock: Clock,
};

export function FacilitiesSection() {
  const { config } = useSite();
  const { facilities } = config;

  return (
    <section
      id="fasilitas"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg-alt)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: 'var(--ihi-accent-gold)' }}
          >
            {facilities.eyebrow}
          </p>
          <h2
            className="font-luxury-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--ihi-text-primary)' }}
          >
            {facilities.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ihi-text-secondary)' }}>
            {facilities.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {facilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="ihi-card flex flex-col justify-between rounded-3xl p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: 'var(--ihi-card-icon-bg)',
                        color: 'var(--ihi-card-icon-color)',
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className="font-luxury-display text-3xl font-bold opacity-25"
                      style={{ color: 'var(--ihi-accent-gold)' }}
                    >
                      {item.number}
                    </span>
                  </div>

                  <h3
                    className="font-luxury-display mt-5 text-xl font-bold sm:text-2xl"
                    style={{ color: 'var(--ihi-text-primary)' }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--ihi-text-secondary)' }}
                  >
                    {item.description}
                  </p>
                </div>

                {item.extraList && item.extraList.length > 0 ? (
                  <div
                    className="mt-6 rounded-2xl p-4"
                    style={{
                      backgroundColor: 'var(--ihi-footer-card-bg)',
                      border: '1px solid var(--ihi-footer-card-border)',
                    }}
                  >
                    {item.extraListTitle ? (
                      <p
                        className="mb-2.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ihi-text-primary)' }}
                      >
                        {item.extraListTitle}
                      </p>
                    ) : null}
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {item.extraList.map((entry, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-1.5 text-xs font-semibold"
                          style={{ color: 'var(--ihi-text-primary)' }}
                        >
                          <Check
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: 'var(--ihi-accent-gold)' }}
                          />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
