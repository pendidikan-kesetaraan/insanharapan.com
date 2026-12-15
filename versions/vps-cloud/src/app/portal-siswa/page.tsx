'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { StudentPortalView } from '@/components/registration/StudentPortalView';

function PortalInner() {
  const params = useSearchParams();
  const kode = params.get('kode') || undefined;
  return <StudentPortalView initialCode={kode} />;
}

export default function PortalSiswaPage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--ihi-page-bg)' }}>
      <Navbar />
      <main className="ihi-form-scope flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="py-16 text-center text-sm">Memuat Portal Siswa...</div>}>
            <PortalInner />
          </Suspense>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
