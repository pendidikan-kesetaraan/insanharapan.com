'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';

export function FloatingWhatsApp() {
  const { config } = useSite();
  const waUrl = buildWhatsAppUrl(config.hero.whatsappNumber, config.hero.whatsappMessage);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversionEvent('Contact', { source: 'floating_whatsapp' })}
      aria-label="Konsultasi Gratis via WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full px-4 py-3 shadow-luxury-lg transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6 sm:px-5"
      style={{
        backgroundColor: 'var(--ihi-floating-wa-bg)',
        color: 'var(--ihi-floating-wa-icon)',
        fontFamily: 'var(--ihi-font-footer-body)',
      }}
    >
      <span className="relative flex h-3 w-3">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
          style={{ backgroundColor: 'var(--ihi-floating-wa-pulse)' }}
        />
        <span
          className="relative inline-flex h-3 w-3 rounded-full"
          style={{ backgroundColor: 'var(--ihi-floating-wa-pulse)' }}
        />
      </span>
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-bold tracking-wide sm:inline">Konsultasi WA</span>
    </a>
  );
}
