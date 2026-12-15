'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ChevronDown, QrCode, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { RegistrationForm } from '@/components/registration/RegistrationForm';
import { PaymentQrisSection } from '@/components/sections/PaymentQrisSection';
import { SmartLink } from '@/components/ui/SmartLink';
import type { PaketLevel } from '@/types/site';

function DaftarInner() {
  const params = useSearchParams();
  const rawPaket = params.get('paket');
  const initialPaket: PaketLevel =
    rawPaket === 'Paket A' || rawPaket === 'Paket B' || rawPaket === 'Paket C'
      ? rawPaket
      : 'Paket C';

  return <RegistrationForm initialPaket={initialPaket} />;
}

export default function DaftarPage() {
  const [showQrisGuide, setShowQrisGuide] = useState(true);

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="ihi-form-scope mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SmartLink
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100"
                style={{
                  color: 'var(--ihi-text-primary)',
                  fontFamily: 'var(--ihi-font-form-label)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali ke Beranda
              </SmartLink>
              <h1
                className="ihi-form-heading mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{
                  color: 'var(--ihi-text-primary)',
                  fontFamily: 'var(--ihi-font-form-heading)',
                }}
              >
                Formulir Pendaftaran Online
              </h1>
              <p
                className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
                style={{
                  color: 'var(--ihi-text-secondary)',
                  fontFamily: 'var(--ihi-font-form-label)',
                }}
              >
                Lengkapi 17 data biodata peserta, lakukan pembayaran via QRIS resmi, dan unggah dokumen persyaratan secara langsung. Umur otomatis terhitung real-time dan dokumen dilengkapi Hover Preview otomatis.
              </p>
            </div>
            <SmartLink
              href="/portal-siswa"
              className="ihi-form-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--ihi-secondary-btn-bg)',
                color: 'var(--ihi-secondary-btn-text)',
                border: '1px solid var(--ihi-secondary-btn-border)',
                fontFamily: 'var(--ihi-font-form-input)',
              }}
            >
              <ShieldCheck className="h-4 w-4 text-[#C9A24D]" />
              Sudah Daftar? Buka Portal Siswa
            </SmartLink>
          </div>

          {/* Embedded QRIS Payment Guide Banner (100% student-facing — zero Admin upload buttons) */}
          <div className="mb-8">
            <button
              type="button"
              onClick={() => setShowQrisGuide((v) => !v)}
              className="ihi-card flex w-full items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--ihi-card-icon-bg)',
                    color: 'var(--ihi-card-icon-color)',
                  }}
                >
                  <QrCode className="h-5 w-5" />
                </div>
                <div>
                  <div
                    className="text-base font-bold"
                    style={{
                      color: 'var(--ihi-text-primary)',
                      fontFamily: 'var(--ihi-font-qris-heading)',
                    }}
                  >
                    Panduan Pembayaran Melalui QRIS Resmi
                  </div>
                  <p
                    className="text-xs"
                    style={{
                      color: 'var(--ihi-text-muted)',
                      fontFamily: 'var(--ihi-font-qris-body)',
                    }}
                  >
                    Klik untuk melihat / menyembunyikan kode QRIS dan langkah pembayaran sebelum mengunggah Bukti Pembayaran
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform ${showQrisGuide ? 'rotate-180' : ''}`}
                style={{ color: 'var(--ihi-accent-gold)' }}
              />
            </button>
            {showQrisGuide ? (
              <div className="mt-4">
                <PaymentQrisSection compact />
              </div>
            ) : null}
          </div>

          <div className="ihi-form-scope">
            <Suspense fallback={<div className="py-16 text-center text-sm">Memuat formulir...</div>}>
              <DaftarInner />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
