'use client';

import React from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Palette,
  Type,
  Users,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { calculateExactAge } from '@/lib/age';

interface OverviewTabProps {
  onNavigateTab: (tab: string) => void;
}

export function OverviewTab({ onNavigateTab }: OverviewTabProps) {
  const { registrations, articles, media, storageLabel } = useSite();

  const countA = registrations.filter((r) => r.jenjangPaket === 'Paket A').length;
  const countB = registrations.filter((r) => r.jenjangPaket === 'Paket B').length;
  const countC = registrations.filter((r) => r.jenjangPaket === 'Paket C').length;
  const pendingCount = registrations.filter(
    (r) => r.status === 'Baru' || r.status === 'Menunggu Verifikasi'
  ).length;
  const verifiedCount = registrations.filter(
    (r) => r.status === 'Terverifikasi' || r.status === 'Aktif Belajar'
  ).length;

  const stats = [
    {
      label: 'Total Pendaftar',
      value: registrations.length,
      sub: `A: ${countA} • B: ${countB} • C: ${countC}`,
      icon: Users,
      tone: 'bg-[#0B1F3A] text-[#F3DC9B]',
    },
    {
      label: 'Menunggu Verifikasi',
      value: pendingCount,
      sub: 'Perlu pengecekan dokumen',
      icon: Clock,
      tone: 'bg-amber-100 text-amber-800',
    },
    {
      label: 'Terverifikasi / Aktif',
      value: verifiedCount,
      sub: 'Berkas disetujui',
      icon: CheckCircle2,
      tone: 'bg-emerald-100 text-emerald-800',
    },
    {
      label: 'Artikel & Media',
      value: `${articles.length} / ${media.length}`,
      sub: `${articles.filter((a) => a.status === 'published').length} artikel terbit`,
      icon: FileText,
      tone: 'bg-sky-100 text-sky-800',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#C9A24D]/30 bg-[#0B1F3A] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C97B]">
            Pusat Kendali Insan Harapan Indonesia
          </p>
          <h2 className="font-luxury-display mt-1 text-2xl font-bold">
            Selamat Datang di Full Visual &amp; Student CMS
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Engine Aktif: <strong className="text-white">{storageLabel}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab('fonts')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C9A24D] px-4 py-2.5 text-xs font-bold text-[#071428] hover:bg-[#DEC074]"
          >
            <Type className="h-4 w-4" />
            Ubah Font Semua Teks
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('theme')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
          >
            <Palette className="h-4 w-4" />
            Ubah Warna Elemen
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('media')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
          >
            <ImageIcon className="h-4 w-4" />
            Kelola Gambar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          return (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {st.label}
                </span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${st.tone}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="font-luxury-display mt-3 text-3xl font-bold text-slate-900">
                {st.value}
              </div>
              <p className="mt-1 text-xs text-slate-500">{st.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Registrations */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <GraduationCap className="h-4 w-4 text-[#C9A24D]" />
            Pendaftar Terbaru
          </h3>
          <button
            type="button"
            onClick={() => onNavigateTab('registrations')}
            className="text-xs font-bold text-[#0B1F3A] underline"
          >
            Lihat Semua Pendaftar
          </button>
        </div>
        {registrations.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Belum ada pendaftar masuk. Coba kirim pendaftaran melalui halaman{' '}
            <strong>/daftar</strong> untuk menguji CRM &amp; Hover Preview Dokumen.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {registrations.slice(0, 5).map((reg) => (
              <div
                key={reg.id}
                className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{reg.namaLengkap}</span>
                    <span className="rounded-full bg-[#0B1F3A] px-2.5 py-0.5 text-[10px] font-bold text-[#F3DC9B]">
                      {reg.jenjangPaket}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {reg.registrationCode} • Umur Real-Time:{' '}
                    <strong>{calculateExactAge(reg.tanggalLahir).formatted}</strong> • {reg.kotaNama}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  {reg.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
