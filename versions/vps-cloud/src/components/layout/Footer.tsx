'use client';

import React from 'react';
import { ArrowRight, GraduationCap, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';
import { SmartLink as Link } from '@/components/ui/SmartLink';

export function Footer() {
  const { config, resolveAssetUrl } = useSite();
  const waUrl = buildWhatsAppUrl(config.footer.whatsappNumber, config.hero.whatsappMessage);
  const logoSrc = config.header.logoUrl ? resolveAssetUrl(config.header.logoUrl) : '';

  return (
    <footer
      style={{
        backgroundColor: 'var(--ihi-footer-bg)',
        color: 'var(--ihi-footer-text)',
        fontFamily: 'var(--ihi-font-footer-body)',
      }}
    >
      {/* Top Luxury CTA Card inside Footer */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl p-7 shadow-luxury sm:p-10"
          style={{
            backgroundColor: 'var(--ihi-footer-top-card-bg)',
            color: 'var(--ihi-footer-top-card-text)',
            border: '1px solid rgba(201,162,77,0.28)',
            fontFamily: 'var(--ihi-font-footer-banner-body)',
          }}
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p
                className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{
                  color: 'var(--ihi-footer-heading)',
                  fontFamily: 'var(--ihi-font-footer-banner-body)',
                }}
              >
                Insan Harapan Indonesia
              </p>
              <h2
                className="text-2xl font-bold leading-snug sm:text-3xl"
                style={{ fontFamily: 'var(--ihi-font-footer-banner-heading)' }}
              >
                {config.footer.topBannerTitle}
              </h2>
              <p
                className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base"
                style={{ fontFamily: 'var(--ihi-font-footer-banner-body)' }}
              >
                {config.footer.topBannerSubtitle}
              </p>
            </div>
            <div
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
              style={{ fontFamily: 'var(--ihi-font-footer-banner-body)' }}
            >
              <Link
                href="/daftar"
                onClick={() => trackConversionEvent('InitiateCheckout', { source: 'footer_banner' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-navbar-cta-bg)',
                  color: 'var(--ihi-navbar-cta-text)',
                }}
              >
                {config.footer.topBannerCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('Contact', { source: 'footer_banner_wa' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ihi-wa-btn-bg)',
                  color: 'var(--ihi-wa-btn-text)',
                }}
              >
                Konsultasi WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={config.header.brandTitle}
                  className="h-11 w-11 rounded-xl object-cover"
                />
              ) : (
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'rgba(201,162,77,0.16)',
                    border: '1px solid rgba(201,162,77,0.45)',
                    color: 'var(--ihi-footer-heading)',
                  }}
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
              )}
              <span
                className="text-xl font-bold"
                style={{
                  color: 'var(--ihi-footer-top-card-text)',
                  fontFamily: 'var(--ihi-font-footer-heading)',
                }}
              >
                {config.header.brandTitle}
              </span>
            </div>
            <p
              className="mt-4 max-w-lg text-sm leading-relaxed opacity-90"
              style={{ fontFamily: 'var(--ihi-font-footer-body)' }}
            >
              {config.footer.shortDescription}
            </p>
            <div
              className="mt-5 flex flex-wrap gap-3 text-xs"
              style={{ fontFamily: 'var(--ihi-font-footer-body)' }}
            >
              <Link
                href="/kebijakan-privacy"
                className="underline-offset-4 transition-colors hover:underline"
                style={{ color: 'var(--ihi-footer-link)' }}
              >
                {config.footer.privacyLabel}
              </Link>
              <span className="opacity-40">•</span>
              <Link
                href="/terms-condition"
                className="underline-offset-4 transition-colors hover:underline"
                style={{ color: 'var(--ihi-footer-link)' }}
              >
                {config.footer.termsLabel}
              </Link>
              <span className="opacity-40">•</span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:underline"
                style={{ color: 'var(--ihi-footer-link)' }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin CMS
              </Link>
            </div>
          </div>

          <div>
            <h3
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{
                color: 'var(--ihi-footer-heading)',
                fontFamily: 'var(--ihi-font-footer-heading)',
              }}
            >
              Navigasi Cepat
            </h3>
            <ul
              className="mt-4 space-y-2.5 text-sm"
              style={{ fontFamily: 'var(--ihi-font-footer-body)' }}
            >
              {config.header.navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:opacity-100"
                    style={{ color: 'var(--ihi-footer-link)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/portal-siswa"
                  className="transition-colors hover:opacity-100"
                  style={{ color: 'var(--ihi-footer-link)' }}
                >
                  {config.header.portalButtonLabel}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{
                  color: 'var(--ihi-footer-heading)',
                  fontFamily: 'var(--ihi-font-footer-heading)',
                }}
              >
                {config.footer.addressLabel}
              </h3>
              <p
                className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed"
                style={{ fontFamily: 'var(--ihi-font-footer-body)' }}
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--ihi-footer-heading)' }} />
                <span>{config.footer.address}</span>
              </p>
            </div>
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{
                  color: 'var(--ihi-footer-heading)',
                  fontFamily: 'var(--ihi-font-footer-heading)',
                }}
              >
                {config.footer.contactLabel}
              </h3>
              <div
                className="mt-3 space-y-2 text-sm"
                style={{ fontFamily: 'var(--ihi-font-footer-body)' }}
              >
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('Contact', { source: 'footer_phone' })}
                  className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
                  style={{ color: 'var(--ihi-footer-link)' }}
                >
                  <Phone className="h-4 w-4 shrink-0" style={{ color: 'var(--ihi-footer-heading)' }} />
                  <span className="font-semibold">{config.footer.phoneDisplay}</span>
                </a>
                {config.footer.email ? (
                  <a
                    href={`mailto:${config.footer.email}`}
                    className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
                    style={{ color: 'var(--ihi-footer-link)' }}
                  >
                    <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--ihi-footer-heading)' }} />
                    <span>{config.footer.email}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Strip */}
      <div
        className="border-t py-5 text-center text-xs"
        style={{
          backgroundColor: 'var(--ihi-footer-copyright-bg)',
          color: 'var(--ihi-footer-copyright-text)',
          borderColor: 'var(--ihi-footer-divider)',
          fontFamily: 'var(--ihi-font-footer-body)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>{config.footer.copyrightText}</p>
          <p className="opacity-75">Pendidikan Kesetaraan Nonformal • Paket A, B &amp; C Online</p>
        </div>
      </div>
    </footer>
  );
}
