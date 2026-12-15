'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { RegistrationForm } from '@/components/registration/RegistrationForm';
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
  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100"
                style={{ color: 'var(--ihi-text-primary)' }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali ke Beranda
              </Link>
              <h1
                className="font-luxury-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: 'var(--ihi-text-primary)' }}
              >
                Formulir Pendaftaran Online
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ihi-text-secondary)' }}>
                Lengkapi 17 data biodata peserta dan unggah dokumen persyaratan secara langsung. Umur otomatis terhitung real-time dan dokumen dilengkapi fitur Hover Preview otomatis.
              </p>
            </div>
            <Link
              href="/portal-siswa"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--ihi-secondary-btn-bg)',
                color: 'var(--ihi-secondary-btn-text)',
                border: '1px solid var(--ihi-secondary-btn-border)',
              }}
            >
              <ShieldCheck className="h-4 w-4 text-[#C9A24D]" />
              Sudah Daftar? Buka Portal Siswa
            </Link>
          </div>

          <Suspense fallback={<div className="py-16 text-center text-sm">Memuat formulir...</div>}>
            <DaftarInner />
          </Suspense>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
