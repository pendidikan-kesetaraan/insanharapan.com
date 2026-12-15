'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  Eye,
  EyeOff,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import type { SectionKey, SiteConfig } from '@/types/site';

const SECTION_LABELS: Record<SectionKey, string> = {
  hero: 'Hero Section (Above The Fold)',
  about: 'Siapa Kami',
  programs: 'Program Yang Kami Tawarkan & Pilihan',
  requirements: 'Persyaratan Program Online (Tabs)',
  facilities: 'Fasilitas yang Didapat',
  testimonials: 'Apa Kata Mereka? (Testimoni)',
  pricing: 'Biaya Investasi Pendidikan',
  qris: 'Panduan Pembayaran QRIS',
  articles: 'Artikel & Panduan Kesetaraan',
  faq: 'FAQ (Pertanyaan Umum)',
};

export function SettingsBackupTab() {
  const { config, updateConfig, resetToDefaultConfig } = useSite();
  const [notice, setNotice] = useState<string | null>(null);

  const toggleVisibility = async (key: SectionKey) => {
    await updateConfig({
      ...config,
      sectionVisibility: {
        ...config.sectionVisibility,
        [key]: !config.sectionVisibility[key],
      },
    });
  };

  const moveSection = async (index: number, direction: -1 | 1) => {
    const nextOrder = [...config.sectionOrder];
    const target = index + direction;
    if (target < 0 || target >= nextOrder.length) return;
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    await updateConfig({ ...config, sectionOrder: nextOrder });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `insanharapan-config-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SiteConfig;
      if (!parsed.theme || !parsed.hero) {
        setNotice('Format file JSON tidak valid.');
        return;
      }
      await updateConfig(parsed);
      setNotice('Konfigurasi tema & konten berhasil diimpor dan diterapkan!');
    } catch {
      setNotice('Gagal membaca file JSON.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-luxury-display text-xl font-bold text-slate-900">
          Visibilitas &amp; Urutan Section Landing Page
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Tampilkan/sembunyikan section atau ubah urutannya secara langsung di halaman utama.
        </p>

        <div className="mt-4 space-y-2">
          {config.sectionOrder.map((key, idx) => {
            const visible = config.sectionVisibility[key];
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1F3A] text-[11px] font-bold text-[#F3DC9B]">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-bold text-slate-800">{SECTION_LABELS[key]}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-35"
                    title="Naikkan"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === config.sectionOrder.length - 1}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-35"
                    title="Turunkan"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVisibility(key)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      visible
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {visible ? 'Tampil' : 'Disembunyikan'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Backup & Sync JSON (GitHub <-> VPS) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="font-luxury-display text-lg font-bold text-slate-900">
          Export / Import Konfigurasi JSON (Sinkronisasi GitHub ↔ VPS Cloud)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Ekspor seluruh pengaturan warna, header, teks, dan layout untuk dicadangkan atau dipindahkan antar versi GitHub dan VPS Cloud.
        </p>

        {notice ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800">
            <Check className="h-4 w-4" />
            {notice}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B]"
          >
            <Download className="h-4 w-4" /> Export Konfigurasi JSON
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50">
            <Upload className="h-4 w-4" /> Import Konfigurasi JSON
            <input
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportJson(e.target.files?.[0])}
            />
          </label>

          <button
            type="button"
            onClick={async () => {
              if (window.confirm('Reset seluruh warna & teks kembali ke pengaturan default asli Insan Harapan Indonesia?')) {
                await resetToDefaultConfig();
                setNotice('Konfigurasi dikembalikan ke pengaturan default.');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
          >
            <RotateCcw className="h-4 w-4" /> Reset Semua ke Default
          </button>
        </div>
      </div>
    </div>
  );
}
