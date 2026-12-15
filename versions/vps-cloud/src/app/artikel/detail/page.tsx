'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CalendarDays, User } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { useSite } from '@/context/SiteContext';
import { sanitizeHtml } from '@/lib/sanitize';
import { SmartLink as Link } from '@/components/ui/SmartLink';

function ArticleDetailInner() {
  const params = useSearchParams();
  const slug = params.get('slug') || '';
  const { articles, resolveAssetUrl } = useSite();

  const article = articles.find((a) => a.slug === slug) || articles[0];

  if (!article) {
    return (
      <div className="py-20 text-center" style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}>
        <p className="text-base font-semibold">Artikel tidak ditemukan.</p>
        <Link href="/artikel" className="mt-4 inline-block text-sm font-bold underline">
          Kembali ke Daftar Artikel
        </Link>
      </div>
    );
  }

  return (
    <article
      className="mx-auto max-w-4xl"
      style={{ fontFamily: 'var(--ihi-font-article-content-body)' }}
    >
      <Link
        href="/artikel"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100"
        style={{
          color: 'var(--ihi-text-primary)',
          fontFamily: 'var(--ihi-font-article-excerpt)',
        }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Artikel
      </Link>

      <div
        className="mt-5 flex flex-wrap items-center gap-3 text-xs"
        style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
      >
        <span
          className="rounded-full px-3 py-1 font-bold"
          style={{
            backgroundColor: 'var(--ihi-card-icon-bg)',
            color: 'var(--ihi-card-icon-color)',
          }}
        >
          {article.category}
        </span>
        <span className="inline-flex items-center gap-1" style={{ color: 'var(--ihi-text-muted)' }}>
          <CalendarDays className="h-3.5 w-3.5" />
          {article.publishedAt}
        </span>
        <span className="inline-flex items-center gap-1" style={{ color: 'var(--ihi-text-muted)' }}>
          <User className="h-3.5 w-3.5" />
          {article.author}
        </span>
      </div>

      <h1
        className="mt-4 text-3xl font-bold leading-tight sm:text-4xl"
        style={{
          color: 'var(--ihi-text-primary)',
          fontFamily: 'var(--ihi-font-article-title)',
        }}
      >
        {article.title}
      </h1>

      <div className="mt-7 overflow-hidden rounded-3xl shadow-luxury">
        <img
          src={resolveAssetUrl(article.coverImage || '/images/article-future.jpg')}
          alt={article.coverAlt || article.title}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <div className="ihi-card mt-8 rounded-3xl p-6 sm:p-10">
        <div
          className="ihi-prose max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(article.contentHtml) }}
        />
      </div>

      <div className="ihi-card mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h3
            className="text-xl font-bold"
            style={{
              color: 'var(--ihi-text-primary)',
              fontFamily: 'var(--ihi-font-article-content-heading)',
            }}
          >
            Siap Melanjutkan Pendidikan Setara SD, SMP, atau SMA?
          </h3>
          <p
            className="mt-1 text-sm"
            style={{
              color: 'var(--ihi-text-secondary)',
              fontFamily: 'var(--ihi-font-article-content-body)',
            }}
          >
            Daftar online sekarang untuk mengamankan kuota Promo Gelombang 1 Insan Harapan Indonesia.
          </p>
        </div>
        <Link
          href="/daftar"
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl px-6 py-3 text-sm font-bold"
          style={{
            backgroundColor: 'var(--ihi-primary-btn-bg)',
            color: 'var(--ihi-primary-btn-text)',
            fontFamily: 'var(--ihi-font-article-excerpt)',
          }}
        >
          Daftar Online Sekarang
        </Link>
      </div>
    </article>
  );
}

export default function ArtikelDetailPage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="py-20 text-center text-sm">Memuat artikel...</div>}>
          <ArticleDetailInner />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
