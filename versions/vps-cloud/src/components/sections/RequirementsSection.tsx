'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileCheck2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function RequirementsSection() {
  const { config } = useSite();
  const { requirements } = config;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGroup = requirements.groups[activeIndex] || requirements.groups[0];

  return (
    <section
      id="persyaratan"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: 'var(--ihi-accent-gold)',
              fontFamily: 'var(--ihi-font-req-tab)',
            }}
          >
            {requirements.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-req-heading)',
            }}
          >
            {requirements.title}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{
              color: 'var(--ihi-text-secondary)',
              fontFamily: 'var(--ihi-font-req-tab)',
            }}
          >
            {requirements.subtitle}
          </p>
        </div>

        {/* Interactive Program Tabs */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Persyaratan Jenjang Paket"
        >
          {requirements.groups.map((group, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className="min-h-[46px] rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-200"
                style={{
                  backgroundColor: isActive
                    ? 'var(--ihi-tab-active-bg)'
                    : 'var(--ihi-tab-inactive-bg)',
                  color: isActive
                    ? 'var(--ihi-tab-active-text)'
                    : 'var(--ihi-tab-inactive-text)',
                  border: `1px solid ${isActive ? 'var(--ihi-accent-gold)' : 'var(--ihi-card-border)'}`,
                  boxShadow: isActive ? '0 10px 26px -10px rgba(11,31,58,0.35)' : 'none',
                  fontFamily: 'var(--ihi-font-req-tab)',
                }}
              >
                {group.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        {activeGroup ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="ihi-card mt-8 overflow-hidden rounded-3xl"
              style={{ fontFamily: 'var(--ihi-font-req-body)' }}
            >
              <div className="ihi-header-card flex flex-col items-start justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(201,162,77,0.18)',
                      color: 'var(--ihi-header-card-subtext)',
                    }}
                  >
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-lg font-bold sm:text-xl"
                    style={{ fontFamily: 'var(--ihi-font-req-card-title)' }}
                  >
                    {activeGroup.title}
                  </h3>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.12)',
                    color: 'var(--ihi-header-card-subtext)',
                    fontFamily: 'var(--ihi-font-req-body)',
                  }}
                >
                  Upload Langsung Secara Online
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <ul className="space-y-4">
                  {activeGroup.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 rounded-2xl p-4"
                      style={{
                        backgroundColor: 'var(--ihi-page-bg)',
                        border: '1px solid var(--ihi-border-color)',
                      }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: 'var(--ihi-accent-gold)' }}
                      />
                      <span
                        className="text-sm font-semibold leading-relaxed sm:text-base"
                        style={{
                          color: 'var(--ihi-text-primary)',
                          fontFamily: 'var(--ihi-font-req-body)',
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="ihi-footer-card flex flex-col items-start justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center sm:px-8"
                style={{ fontFamily: 'var(--ihi-font-req-body)' }}
              >
                <p className="text-xs sm:text-sm">
                  Semua dokumen dapat langsung diunggah pada formulir pendaftaran online (format gambar/PDF).
                </p>
                <Link
                  href={`/daftar?paket=${encodeURIComponent(activeGroup.level)}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--ihi-footer-card-btn-bg)',
                    color: 'var(--ihi-footer-card-btn-text)',
                  }}
                >
                  Daftar {activeGroup.level}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : null}
      </div>
    </section>
  );
}
