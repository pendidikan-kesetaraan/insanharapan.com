'use client';

import React from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function ArticlesSection() {
  const { config, articles, resolveAssetUrl } = useSite();
  const published = articles.filter((a) => a.status === 'published').slice(0, 3);

  if (published.length === 0) return null;

  return (
    <section
      id="artikel"
      className="scroll-mt-24 py-20 sm:py-24"
      style={{ backgroundColor: 'var(--ihi-page-bg)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{
                color: 'var(--ihi-accent-gold)',
                fontFamily: 'var(--ihi-font-article-excerpt)',
              }}
            >
              {config.articlesSection.eyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                color: 'var(--ihi-text-primary)',
                fontFamily: 'var(--ihi-font-articles-heading)',
              }}
            >
              {config.articlesSection.title}
            </h2>
            <p
              className="mt-2.5 text-sm leading-relaxed sm:text-base"
              style={{
                color: 'var(--ihi-text-secondary)',
                fontFamily: 'var(--ihi-font-article-excerpt)',
              }}
            >
              {config.articlesSection.subtitle}
            </p>
          </div>
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--ihi-secondary-btn-bg)',
              color: 'var(--ihi-secondary-btn-text)',
              border: '1px solid var(--ihi-secondary-btn-border)',
              fontFamily: 'var(--ihi-font-article-excerpt)',
            }}
          >
            Semua Artikel
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {published.map((article) => (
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
                <h3
                  className="mt-3.5 text-lg font-bold leading-snug sm:text-xl"
                  style={{
                    color: 'var(--ihi-text-primary)',
                    fontFamily: 'var(--ihi-font-article-title)',
                  }}
                >
                  {article.title}
                </h3>
                <p
                  className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed"
                  style={{
                    color: 'var(--ihi-text-secondary)',
                    fontFamily: 'var(--ihi-font-article-excerpt)',
                  }}
                >
                  {article.excerpt}
                </p>
              </div>
              <div
                className="ihi-footer-card px-6 py-3.5"
                style={{ fontFamily: 'var(--ihi-font-article-excerpt)' }}
              >
                <Link
                  href={`/artikel/detail?slug=${encodeURIComponent(article.slug)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold"
                  style={{ color: 'var(--ihi-text-primary)' }}
                >
                  Baca Selengkapnya
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
