'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useSite } from '@/context/SiteContext';
import { sanitizeHtml } from '@/lib/sanitize';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export default function PrivacyPolicyPage() {
  const { config } = useSite();

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main
        className="flex-1 px-4 py-12 sm:px-6 lg:px-8"
        style={{ fontFamily: 'var(--ihi-font-legal-body)' }}
      >
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-legal-body)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Beranda
          </Link>
          <div className="ihi-card mt-5 overflow-hidden rounded-3xl">
            <div className="ihi-header-card px-6 py-7 sm:px-10">
              <h1
                className="text-2xl font-bold sm:text-3xl"
                style={{ fontFamily: 'var(--ihi-font-legal-heading)' }}
              >
                {config.legal.privacyTitle}
              </h1>
              <p
                className="mt-1 text-xs opacity-80"
                style={{ fontFamily: 'var(--ihi-font-legal-body)' }}
              >
                {config.header.brandTitle}
              </p>
            </div>
            <div
              className="ihi-prose ihi-prose-legal p-6 sm:p-10"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(config.legal.privacyHtml) }}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
