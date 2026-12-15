'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';

export function FaqSection() {
  const { config } = useSite();
  const { faq } = config;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id || null);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg-alt)' }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: 'var(--ihi-accent-gold)',
              fontFamily: 'var(--ihi-font-faq-question)',
            }}
          >
            {faq.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-faq-heading)',
            }}
          >
            {faq.title}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{
              color: 'var(--ihi-text-secondary)',
              fontFamily: 'var(--ihi-font-faq-answer)',
            }}
          >
            {faq.subtitle}
          </p>
        </div>

        <div className="mt-10 space-y-3.5">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl transition-shadow"
                style={{
                  border: '1px solid var(--ihi-faq-border)',
                  backgroundColor: 'var(--ihi-faq-header-bg)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  style={{
                    backgroundColor: 'var(--ihi-faq-header-bg)',
                    color: 'var(--ihi-faq-header-text)',
                    fontFamily: 'var(--ihi-font-faq-question)',
                  }}
                >
                  <span className="text-sm font-bold leading-snug sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: 'var(--ihi-accent-gold)' }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="border-t px-6 py-5 text-sm leading-relaxed sm:text-[15px]"
                        style={{
                          backgroundColor: 'var(--ihi-faq-body-bg)',
                          color: 'var(--ihi-faq-body-text)',
                          borderColor: 'var(--ihi-faq-border)',
                          fontFamily: 'var(--ihi-font-faq-answer)',
                        }}
                      >
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
