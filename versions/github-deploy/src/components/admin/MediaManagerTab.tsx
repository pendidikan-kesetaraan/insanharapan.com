'use client';

import React, { useMemo, useState } from 'react';
import { Check, ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { AdminImageField } from './AdminImageField';
import { DocumentHoverPreview } from '@/components/preview/DocumentHoverPreview';
import {
  DocumentLightboxModal,
  type LightboxItem,
} from '@/components/preview/DocumentLightboxModal';

export function MediaManagerTab() {
  const {
    config,
    media,
    uploadFile,
    deleteMedia,
    updateConfig,
    resolveAssetUrl,
    setAdminPreviewFocus,
  } = useSite();
  const [uploading, setUploading] = useState(false);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-lg font-bold text-slate-900 sm:text-xl">
            Pusat Ganti Foto Website &amp; Galeri Media
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Ganti foto bagian mana pun (Foto Utama Hero, Latar Hero, Logo, Siapa Kami, Kartu Paket A/B/C, Foto Testimoni, QRIS, SEO) langsung dengan 1 klik! Setiap foto otomatis tersimpan dan tampil di Live Preview sebelah kanan.
          </p>
        </div>

        <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          {uploading ? 'Mengunggah...' : 'Tambah ke Galeri Media'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            className="hidden"
            onChange={(e) => {
              void handleUploadNew(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </label>
      </div>

      {toast ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
          <Check className="h-4 w-4" />
          {toast}
        </div>
      ) : null}

      {/* ALL ACTIVE WEBSITE PHOTO SLOTS — 1-CLICK DIRECT REPLACE */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            1. Ganti Langsung Foto di Setiap Bagian Website
          </h3>
          <p className="text-xs text-slate-500">
            Klik <strong>Ganti Foto / Upload Baru</strong> pada bagian yang ingin Anda ubah fotonya:
          </p>
        </div>

        <div className="space-y-3.5">
          {/* 1. Foto Utama Hero (Kanan) */}
          <AdminImageField
            label="Foto Utama Hero (Bagian Kanan — Foto Belajar)"
            helperText="Foto utama di sebelah kanan Hero Section pada halaman depan."
            value={config.hero.heroImageUrl}
            defaultUrl="/images/hero-study.jpg"
            onCommitUrl={async (newUrl) => {
              setAdminPreviewFocus('home', 'beranda');
              await updateConfig({
                ...config,
                hero: { ...config.hero, heroImageUrl: newUrl },
              });
            }}
          />

          {/* 2. Gambar Latar Belakang Hero */}
          <AdminImageField
            label="Gambar Latar Belakang Hero (Opsional)"
            helperText="Foto latar belakang penuh di belakang teks Hero Section."
            value={config.hero.heroBgImageUrl || ''}
            allowEmpty
            onCommitUrl={async (newUrl) => {
              setAdminPreviewFocus('home', 'beranda');
              await updateConfig({
                ...config,
                hero: { ...config.hero, heroBgImageUrl: newUrl },
              });
            }}
          />

          {/* 3. Logo Header & Footer */}
          <AdminImageField
            label="Logo Brand Header & Footer"
            helperText="Logo di pojok kiri atas Navbar dan di Footer."
            value={config.header.logoUrl}
            allowEmpty
            aspect="square"
            onCommitUrl={async (newUrl) => {
              setAdminPreviewFocus('home', 'beranda');
              await updateConfig({
                ...config,
                header: { ...config.header, logoUrl: newUrl },
              });
            }}
          />

          {/* 4. Foto Siapa Kami */}
          <AdminImageField
            label="Foto Utama Section Siapa Kami (Tentang)"
            helperText="Foto kartu visual di sebelah kiri section Siapa Kami."
            value={config.about.imageUrl}
            defaultUrl="/images/about-study.jpg"
            onCommitUrl={async (newUrl) => {
              setAdminPreviewFocus('home', 'tentang');
              await updateConfig({
                ...config,
                about: { ...config.about, imageUrl: newUrl },
              });
            }}
          />

          {/* 5. Foto Kartu Program Pilihan (Paket A, B, C) */}
          {config.programs.items.map((prog, idx) => {
            const defaults = [
              '/images/about-study.jpg',
              '/images/hero-study.jpg',
              '/images/article-future.jpg',
            ];
            return (
              <AdminImageField
                key={prog.id}
                label={`Foto Sampul Kartu Program — ${prog.title}`}
                helperText={`Foto di bagian atas kartu ${prog.title}.`}
                value={prog.image}
                defaultUrl={defaults[idx] || '/images/hero-study.jpg'}
                allowEmpty
                onCommitUrl={async (newUrl) => {
                  setAdminPreviewFocus('home', 'program');
                  const items = [...config.programs.items];
                  items[idx] = { ...prog, image: newUrl };
                  await updateConfig({
                    ...config,
                    programs: { ...config.programs, items },
                  });
                }}
              />
            );
          })}

          {/* 6. Foto Avatar Testimoni */}
          {config.testimonials.items.map((testi, idx) => (
            <AdminImageField
              key={testi.id}
              label={`Foto Profil Testimoni — ${testi.name} (${testi.age})`}
              helperText="Upload foto peserta testimoni (atau kosongkan untuk avatar inisial)."
              value={testi.avatarUrl}
              allowEmpty
              aspect="square"
              onCommitUrl={async (newUrl) => {
                setAdminPreviewFocus('home', 'testimoni');
                const items = [...config.testimonials.items];
                items[idx] = { ...testi, avatarUrl: newUrl };
                await updateConfig({
                  ...config,
                  testimonials: { ...config.testimonials, items },
                });
              }}
            />
          ))}

          {/* 7. Gambar Kode QRIS */}
          <AdminImageField
            label="Gambar Kode QRIS Pembayaran Resmi"
            helperText="Ditampilkan pada Panduan Pembayaran QRIS di Beranda & Halaman Pendaftaran."
            value={config.qris.qrisImageUrl}
            allowEmpty
            aspect="contain"
            onCommitUrl={async (newUrl) => {
              setAdminPreviewFocus('home', 'pembayaran');
              await updateConfig({
                ...config,
                qris: { ...config.qris, qrisImageUrl: newUrl },
              });
            }}
          />

          {/* 8. Gambar SEO OpenGraph */}
          <AdminImageField
            label="Gambar Share Sosial Media & WhatsApp (SEO OpenGraph)"
            helperText="Gambar preview saat link website dibagikan."
            value={config.seo.ogImage}
            defaultUrl="/images/hero-study.jpg"
            onCommitUrl={async (newUrl) => {
              await updateConfig({
                ...config,
                seo: { ...config.seo, ogImage: newUrl },
              });
            }}
          />
        </div>
      </div>

      {/* MEDIA GALLERY LIBRARY */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900">
          2. Pustaka Galeri Media ({media.length} Gambar Tersimpan)
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Arahkan kursor (hover) untuk preview otomatis atau klik untuk tampilan layar penuh (Lightbox).
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {media.map((item, idx) => {
            const resolvedUrl = resolveAssetUrl(item.url);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2.5"
              >
                <div className="min-w-0 flex-1">
                  <DocumentHoverPreview
                    file={{
                      id: item.id,
                      name: item.name,
                      mimeType: item.mimeType,
                      size: item.size,
                      url: resolvedUrl,
                      uploadedAt: item.createdAt,
                    }}
                    label="Aset Galeri"
                    onOpenLightbox={() => setLightboxIdx(idx)}
                    compact
                  />
                </div>
                {!item.id.startsWith('media-') ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Hapus gambar "${item.name}" dari galeri?`)) {
                        void deleteMedia(item.id);
                      }
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50"
                    title="Hapus Gambar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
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
