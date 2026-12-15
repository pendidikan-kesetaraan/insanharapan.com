'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Maximize2,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { SmartLink } from '@/components/ui/SmartLink';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';
import { DocumentLightboxModal } from '@/components/preview/DocumentLightboxModal';

interface PaymentQrisSectionProps {
  compact?: boolean;
}

export function PaymentQrisSection({ compact = false }: PaymentQrisSectionProps) {
  const { config, resolveAssetUrl } = useSite();
  const { qris } = config;
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const qrisImgSrc = qris.qrisImageUrl ? resolveAssetUrl(qris.qrisImageUrl) : '';
  const waUrl = buildWhatsAppUrl(
    config.hero.whatsappNumber,
    'Halo Admin Insan Harapan Indonesia, saya ingin konfirmasi pembayaran melalui QRIS untuk program Kejar Paket A/B/C.'
  );
  const waRequestQrisUrl = buildWhatsAppUrl(
    config.hero.whatsappNumber,
    'Halo Admin Insan Harapan Indonesia, mohon kirimkan Kode QRIS resmi untuk pembayaran pendaftaran Kejar Paket A/B/C.'
  );

  const qrisLightboxItems = qrisImgSrc
    ? [
        {
          label: `QRIS Resmi — ${qris.merchantName}`,
          file: {
            id: 'qris-official',
            name: `QRIS-${qris.merchantName.replace(/\s+/g, '-')}.png`,
            mimeType: 'image/png',
            size: 0,
            url: qrisImgSrc,
            uploadedAt: config.updatedAt,
          },
        },
      ]
    : [];

  return (
    <section
      id={compact ? 'panduan-qris-daftar' : 'pembayaran'}
      className={compact ? '' : 'scroll-mt-24 py-20 sm:py-24'}
      style={{
        ...(compact ? {} : { backgroundColor: 'var(--ihi-page-bg)' }),
        fontFamily: 'var(--ihi-font-qris-body)',
      }}
    >
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        {!compact ? (
          <div className="mx-auto max-w-2xl text-center">
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{
                color: 'var(--ihi-accent-gold)',
                fontFamily: 'var(--ihi-font-qris-body)',
              }}
            >
              {qris.eyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                color: 'var(--ihi-text-primary)',
                fontFamily: 'var(--ihi-font-qris-heading)',
              }}
            >
              {qris.title}
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed sm:text-base"
              style={{
                color: 'var(--ihi-text-secondary)',
                fontFamily: 'var(--ihi-font-qris-body)',
              }}
            >
              {qris.subtitle}
            </p>
          </div>
        ) : null}

        <motion.div
          initial={compact ? false : { opacity: 0, y: 18 }}
          whileInView={compact ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className={`grid grid-cols-1 gap-7 lg:grid-cols-12 ${compact ? '' : 'mt-12'}`}
        >
          {/* Left: Official QRIS Visual Card (100% Student-Facing — zero Admin Upload buttons) */}
          <div className="ihi-card flex flex-col overflow-hidden rounded-3xl lg:col-span-5">
            <div className="ihi-header-card flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'rgba(201,162,77,0.2)',
                    color: 'var(--ihi-header-card-subtext)',
                  }}
                >
                  <QrCode className="h-5 w-5" />
                </div>
                <div>
                  <div
                    className="text-base font-bold"
                    style={{ fontFamily: 'var(--ihi-font-qris-heading)' }}
                  >
                    QRIS Resmi Nasional
                  </div>
                  <div
                    className="text-[11px] opacity-80"
                    style={{ fontFamily: 'var(--ihi-font-qris-body)' }}
                  >
                    {qris.merchantName}
                  </div>
                </div>
              </div>
              <span
                className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--ihi-accent-gold)',
                  color: '#071428',
                  fontFamily: 'var(--ihi-font-qris-body)',
                }}
              >
                Scan &amp; Bayar
              </span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              {qrisImgSrc ? (
                <div className="group relative w-full max-w-[290px] overflow-hidden rounded-2xl border-2 border-[#C9A24D]/45 bg-white p-3 shadow-md">
                  <img
                    src={qrisImgSrc}
                    alt={qris.qrisImageAlt || 'QRIS Insan Harapan Indonesia'}
                    onClick={() => setLightboxOpen(true)}
                    className="mx-auto max-h-[320px] w-full cursor-pointer rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-200"
                    style={{ fontFamily: 'var(--ihi-font-qris-body)' }}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Perbesar Gambar QRIS
                  </button>
                </div>
              ) : (
                <div
                  className="flex w-full max-w-[290px] flex-col items-center justify-center rounded-2xl border p-7"
                  style={{
                    borderColor: 'var(--ihi-border-color)',
                    backgroundColor: 'var(--ihi-page-bg)',
                  }}
                >
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--ihi-card-icon-bg)',
                      color: 'var(--ihi-card-icon-color)',
                    }}
                  >
                    <QrCode className="h-11 w-11" />
                  </div>
                  <p
                    className="mt-4 text-sm font-bold"
                    style={{
                      color: 'var(--ihi-text-primary)',
                      fontFamily: 'var(--ihi-font-qris-heading)',
                    }}
                  >
                    Kode QRIS Resmi {qris.merchantName}
                  </p>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{
                      color: 'var(--ihi-text-muted)',
                      fontFamily: 'var(--ihi-font-qris-body)',
                    }}
                  >
                    Pembayaran resmi mendukung seluruh Mobile Banking &amp; E-Wallet melalui QRIS atas nama{' '}
                    <strong>{qris.merchantName}</strong>. Hubungi layanan resmi kami di bawah ini jika membutuhkan bantuan kode pembayaran.
                  </p>
                  <a
                    href={waRequestQrisUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('Contact', { source: 'qris_request_wa' })}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--ihi-wa-btn-bg)',
                      color: 'var(--ihi-wa-btn-text)',
                      fontFamily: 'var(--ihi-font-qris-body)',
                    }}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Minta Kode QRIS via WhatsApp
                  </a>
                </div>
              )}

              <div
                className="mt-5 w-full rounded-2xl border p-3.5 text-left text-xs"
                style={{
                  borderColor: 'var(--ihi-border-color)',
                  backgroundColor: 'var(--ihi-page-bg)',
                  fontFamily: 'var(--ihi-font-qris-body)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: 'var(--ihi-text-muted)' }}>Merchant:</span>
                  <strong style={{ color: 'var(--ihi-text-primary)' }}>{qris.merchantName}</strong>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span style={{ color: 'var(--ihi-text-muted)' }}>NMID:</span>
                  <strong className="text-[11px]" style={{ color: 'var(--ihi-text-primary)' }}>
                    {qris.nmid}
                  </strong>
                </div>
                <div
                  className="mt-1.5 flex items-center justify-between gap-2 border-t pt-1.5"
                  style={{ borderColor: 'var(--ihi-border-color)' }}
                >
                  <span style={{ color: 'var(--ihi-text-muted)' }}>Info Nominal:</span>
                  <strong style={{ color: 'var(--ihi-accent-gold)' }}>{qris.amountLabel}</strong>
                </div>
              </div>
            </div>

            {qrisImgSrc ? (
              <div className="ihi-footer-card px-6 py-3.5">
                <a
                  href={qrisImgSrc}
                  download={`QRIS-${qris.merchantName.replace(/\s+/g, '-')}.png`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--ihi-footer-card-btn-bg)',
                    color: 'var(--ihi-footer-card-btn-text)',
                    fontFamily: 'var(--ihi-font-qris-body)',
                  }}
                >
                  <Download className="h-4 w-4" />
                  Unduh Gambar QRIS ke HP
                </a>
              </div>
            ) : null}
          </div>

          {/* Right: 5-Step QRIS Guide */}
          <div className="ihi-card flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-7">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--ihi-card-icon-bg)',
                    color: 'var(--ihi-card-icon-color)',
                  }}
                >
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold"
                    style={{
                      color: 'var(--ihi-text-primary)',
                      fontFamily: 'var(--ihi-font-qris-heading)',
                    }}
                  >
                    Langkah Pembayaran via QRIS
                  </h3>
                  <p
                    className="text-xs"
                    style={{
                      color: 'var(--ihi-text-muted)',
                      fontFamily: 'var(--ihi-font-qris-body)',
                    }}
                  >
                    Mendukung seluruh aplikasi Mobile Banking &amp; E-Wallet di Indonesia
                  </p>
                </div>
              </div>

              <ol className="mt-6 space-y-3.5">
                {qris.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border p-3.5"
                    style={{
                      borderColor: 'var(--ihi-border-color)',
                      backgroundColor: 'var(--ihi-page-bg)',
                    }}
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-header-card-bg)',
                        color: 'var(--ihi-header-card-subtext)',
                        fontFamily: 'var(--ihi-font-qris-heading)',
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span
                      className="text-sm leading-relaxed"
                      style={{
                        color: 'var(--ihi-text-secondary)',
                        fontFamily: 'var(--ihi-font-qris-body)',
                      }}
                    >
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Supported Banks & E-Wallets */}
              <div className="mt-6">
                <p
                  className="mb-2 text-[11px] font-bold uppercase tracking-wider"
                  style={{
                    color: 'var(--ihi-text-muted)',
                    fontFamily: 'var(--ihi-font-qris-body)',
                  }}
                >
                  Didukung oleh Aplikasi Pembayaran:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {qris.supportedApps.map((app, i) => (
                    <span
                      key={i}
                      className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        borderColor: 'var(--ihi-border-color)',
                        backgroundColor: 'var(--ihi-surface-bg)',
                        color: 'var(--ihi-text-primary)',
                        fontFamily: 'var(--ihi-font-qris-body)',
                      }}
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Security Note */}
              <div
                className="ihi-glass-card mt-5 flex items-start gap-2.5 rounded-2xl p-4 text-xs leading-relaxed"
                style={{ fontFamily: 'var(--ihi-font-qris-body)' }}
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9D76]" />
                <span>{qris.note}</span>
              </div>
            </div>

            {!compact ? (
              <div className="ihi-footer-card flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <SmartLink
                  href="/daftar"
                  onClick={() => trackConversionEvent('InitiateCheckout', { source: 'qris_section' })}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold sm:text-sm"
                  style={{
                    backgroundColor: 'var(--ihi-footer-card-btn-bg)',
                    color: 'var(--ihi-footer-card-btn-text)',
                    fontFamily: 'var(--ihi-font-qris-body)',
                  }}
                >
                  {qris.ctaUploadLabel}
                  <ArrowRight className="h-4 w-4" />
                </SmartLink>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('Contact', { source: 'qris_section_wa' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold sm:text-sm"
                  style={{
                    backgroundColor: 'var(--ihi-wa-btn-bg)',
                    color: 'var(--ihi-wa-btn-text)',
                    fontFamily: 'var(--ihi-font-qris-body)',
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Konfirmasi WA
                </a>
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>

      <DocumentLightboxModal
        items={qrisLightboxItems}
        activeIndex={lightboxOpen ? 0 : null}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
