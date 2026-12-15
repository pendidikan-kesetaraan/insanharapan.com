'use client';

import React, { useMemo, useState } from 'react';
import { Check, ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DocumentHoverPreview } from '@/components/preview/DocumentHoverPreview';
import {
  DocumentLightboxModal,
  type LightboxItem,
} from '@/components/preview/DocumentLightboxModal';

type ImageSlotKey =
  | 'qrisImage'
  | 'logo'
  | 'heroImage'
  | 'aboutImage'
  | 'paketA'
  | 'paketB'
  | 'paketC'
  | 'ogImage';

const SLOT_LABELS: { key: ImageSlotKey; label: string }[] = [
  { key: 'qrisImage', label: 'Gambar Kode QRIS Pembayaran' },
  { key: 'logo', label: 'Logo Header & Footer' },
  { key: 'heroImage', label: 'Gambar Utama Hero' },
  { key: 'aboutImage', label: 'Gambar Section Siapa Kami' },
  { key: 'paketA', label: 'Cover Kartu Paket A' },
  { key: 'paketB', label: 'Cover Kartu Paket B' },
  { key: 'paketC', label: 'Cover Kartu Paket C' },
  { key: 'ogImage', label: 'Gambar SEO OpenGraph' },
];

export function MediaManagerTab() {
  const { config, media, uploadFile, deleteMedia, updateConfig, resolveAssetUrl } = useSite();
  const [uploading, setUploading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<ImageSlotKey>('qrisImage');
  const [toast, setToast] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      media.map((m) => ({
        label: m.name,
        file: {
          id: m.id,
          name: m.name,
          mimeType: m.mimeType,
          size: m.size,
          url: resolveAssetUrl(m.url),
          uploadedAt: m.createdAt,
        },
      })),
    [media, resolveAssetUrl]
  );

  const handleUploadNew = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      await uploadFile(file, 'media');
      setToast(`Gambar "${file.name}" berhasil ditambahkan ke Galeri Media.`);
      setTimeout(() => setToast(null), 3000);
    } finally {
      setUploading(false);
    }
  };

  const assignToSlot = async (url: string, slot: ImageSlotKey) => {
    const next = structuredClone(config);
    if (slot === 'qrisImage') next.qris.qrisImageUrl = url;
    if (slot === 'logo') next.header.logoUrl = url;
    if (slot === 'heroImage') next.hero.heroImageUrl = url;
    if (slot === 'aboutImage') next.about.imageUrl = url;
    if (slot === 'ogImage') next.seo.ogImage = url;
    if (slot === 'paketA' && next.programs.items[0]) next.programs.items[0].image = url;
    if (slot === 'paketB' && next.programs.items[1]) next.programs.items[1].image = url;
    if (slot === 'paketC' && next.programs.items[2]) next.programs.items[2].image = url;

    await updateConfig(next);
    const slotLabel = SLOT_LABELS.find((s) => s.key === slot)?.label || slot;
    setToast(`Gambar berhasil diterapkan ke "${slotLabel}"!`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-xl font-bold text-slate-900">
            Media &amp; Image Manager
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Tambah gambar baru atau ubah gambar di seluruh bagian website (Logo, Hero, Siapa Kami, Kartu Paket A/B/C, SEO). Hover gambar untuk preview otomatis.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          {uploading ? 'Mengunggah...' : 'Upload Gambar Baru'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            className="hidden"
            onChange={(e) => handleUploadNew(e.target.files?.[0])}
          />
        </label>
      </div>

      {toast ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
          <Check className="h-4 w-4" />
          {toast}
        </div>
      ) : null}

      {/* Target Slot Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Pilih Target Elemen yang Akan Diubah Gambarnya:
          </span>
          <select
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value as ImageSlotKey)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900"
          >
            {SLOT_LABELS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Gallery Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((item, idx) => {
            const resolvedUrl = resolveAssetUrl(item.url);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3"
              >
                <DocumentHoverPreview
                  file={{
                    id: item.id,
                    name: item.name,
                    mimeType: item.mimeType,
                    size: item.size,
                    url: resolvedUrl,
                    uploadedAt: item.createdAt,
                  }}
                  label="Aset Media"
                  onOpenLightbox={() => setLightboxIdx(idx)}
                />
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => assignToSlot(item.url, selectedSlot)}
                    className="flex-1 rounded-xl bg-[#0B1F3A] px-3 py-2 text-[11px] font-bold text-[#F3DC9B] hover:bg-[#163661]"
                  >
                    Pasang ke {SLOT_LABELS.find((s) => s.key === selectedSlot)?.label}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Hapus gambar "${item.name}" dari galeri?`)) {
                        void deleteMedia(item.id);
                      }
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50"
                    title="Hapus Gambar"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <DocumentLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
