'use client';

import React, { useState } from 'react';
import { ArrowRight, CalendarDays, Search } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { useSite } from '@/context/SiteContext';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export default function ArtikelIndexPage() {
  const { config, articles, resolveAssetUrl } = useSite();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  const published = articles.filter((a) => a.status === 'published');
  const categories = ['Semua', ...Array.from(new Set(published.map((a) => a.category)))];

  const filtered = published.filter((a) => {
    const matchCat = category === 'Semua' || a.category === category;
    const matchText =
      !search.trim() ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchText;
  });

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main
        className="flex-1 py-14 sm:py-16"
        style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{
                color: 'var(--ihi-accent-gold)',
                fontFamily: 'var(--ihi-font-article-excerpt)',
              }}
            >
              {config.articlesSection.eyebrow}
            </p>
            <h1
              className="mt-3 text-3xl font-bold sm:text-5xl"
              style={{
                color: 'var(--ihi-text-primary)',
                fontFamily: 'var(--ihi-font-articles-heading)',
              }}
            >
              {config.articlesSection.title}
            </h1>
            <p
              className="mt-3 text-sm leading-relaxed sm:text-base"
              style={{
                color: 'var(--ihi-text-secondary)',
                fontFamily: 'var(--ihi-font-article-excerpt)',
              }}
            >
              {config.articlesSection.subtitle}
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="rounded-xl px-4 py-2 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor:
                      category === cat ? 'var(--ihi-tab-active-bg)' : 'var(--ihi-tab-inactive-bg)',
                    color:
                      category === cat
                        ? 'var(--ihi-tab-active-text)'
                        : 'var(--ihi-tab-inactive-text)',
                    border: '1px solid var(--ihi-card-border)',
                    fontFamily: 'var(--ihi-font-article-excerpt)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari artikel..."
                className="ihi-input w-full rounded-xl py-2.5 pl-4 pr-10 text-sm"
                style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article key={article.id} className="ihi-card flex flex-col overflow-hidden rounded-3xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={resolveAssetUrl(article.coverImage || '/images/article-future.jpg')}
                    alt={article.coverAlt || article.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div
                    className="flex items-center justify-between gap-2 text-xs"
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
                  </div>
                  <h2
                    className="mt-3.5 text-xl font-bold leading-snug"
                    style={{
                      color: 'var(--ihi-text-primary)',
                      fontFamily: 'var(--ihi-font-article-title)',
                    }}
                  >
                    {article.title}
                  </h2>
                  <p
                    className="mt-2.5 flex-1 text-sm leading-relaxed"
                    style={{
                      color: 'var(--ihi-text-secondary)',
                      fontFamily: 'var(--ihi-font-article-excerpt)',
                    }}
                  >
                    {article.excerpt}
                  </p>
                </div>
                <div
                  className="ihi-footer-card px-6 py-4"
                  style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
                >
                  <Link
                    href={`/artikel/detail?slug=${encodeURIComponent(article.slug)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold"
                    style={{ color: 'var(--ihi-text-primary)' }}
                  >
                    Baca Artikel
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
