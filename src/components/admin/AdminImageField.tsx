'use client';

import React, { useState } from 'react';
import {
  Check,
  Image as ImageIcon,
  Link2,
  Loader2,
  Maximize2,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DocumentLightboxModal } from '@/components/preview/DocumentLightboxModal';

interface AdminImageFieldProps {
  label: string;
  helperText?: string;
  value: string;
  defaultUrl?: string;
  allowEmpty?: boolean;
  aspect?: 'landscape' | 'square' | 'contain';
  onCommitUrl: (newUrl: string) => Promise<void> | void;
}

export function AdminImageField({
  label,
  helperText,
  value,
  defaultUrl = '',
  allowEmpty = false,
  aspect = 'landscape',
  onCommitUrl,
}: AdminImageFieldProps) {
  const { media, uploadFile, resolveAssetUrl } = useSite();
  const [uploading, setUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState(value || '');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const resolvedSrc = value ? resolveAssetUrl(value) : '';

  const flashSaved = (msg: string) => {
    setErrorMsg(null);
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setErrorMsg(null);
    setUploading(true);
    try {
      const uploaded = await uploadFile(file, 'media');
      await onCommitUrl(uploaded.url);
      setUrlDraft(uploaded.url);
      flashSaved('Foto baru berhasil diunggah & langsung disimpan!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengunggah gambar.');
    } finally {
      setUploading(false);
    }
  };

  const handleSelectGallery = async (galleryUrl: string) => {
    if (!galleryUrl) return;
    await onCommitUrl(galleryUrl);
    setUrlDraft(galleryUrl);
    flashSaved('Foto dari galeri diterapkan & disimpan!');
  };

  const handleApplyExternalUrl = async () => {
    const clean = urlDraft.trim();
    await onCommitUrl(clean);
    setShowUrlInput(false);
    flashSaved('URL gambar diterapkan & disimpan!');
  };

  const handleResetDefault = async () => {
    await onCommitUrl(defaultUrl);
    setUrlDraft(defaultUrl);
    flashSaved('Dikembalikan ke foto default!');
  };

  const handleClear = async () => {
    await onCommitUrl('');
    setUrlDraft('');
    flashSaved('Foto dikosongkan!');
  };

  const thumbBoxClass =
    aspect === 'square'
      ? 'h-24 w-24'
      : aspect === 'contain'
        ? 'h-28 w-28'
        : 'h-28 w-44';

  return (
    <div className="rounded-2xl border border-[#C9A24D]/45 bg-[#FAF9F6] p-4 shadow-sm">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {/* Live Thumbnail Preview */}
        <div
          className={`group relative ${thumbBoxClass} shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm`}
        >
          {resolvedSrc ? (
            <>
              <img
                src={resolvedSrc}
                alt={label}
                onClick={() => setLightboxOpen(true)}
                className={`h-full w-full cursor-pointer ${
                  aspect === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                }`}
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                title="Perbesar Foto"
                className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[#071428]/80 text-white opacity-90 transition-opacity hover:bg-[#C9A24D] hover:text-[#071428]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-slate-400">
              <ImageIcon className="h-7 w-7" />
              <span className="mt-1 text-[10px] font-bold leading-tight">Belum Ada Foto</span>
            </div>
          )}
        </div>

        {/* Upload / Gallery / URL / Reset Controls */}
        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              {label}
            </div>
            {helperText ? (
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">{helperText}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Primary 1-Click Upload & Replace */}
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-bold text-[#F3DC9B] shadow-sm transition-colors hover:bg-[#163661]">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {uploading ? 'Mengunggah...' : resolvedSrc ? 'Ganti Foto / Upload Baru' : 'Upload Foto'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                className="hidden"
                onChange={(e) => {
                  void handleFileChange(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </label>

            {/* Toggle External URL Input */}
            <button
              type="button"
              onClick={() => {
                setUrlDraft(value || '');
                setShowUrlInput((v) => !v);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Link2 className="h-3.5 w-3.5" />
              Link URL
            </button>

            {/* Reset to Default Photo */}
            {defaultUrl && value !== defaultUrl ? (
              <button
                type="button"
                onClick={() => void handleResetDefault()}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Foto Default
              </button>
            ) : null}

            {/* Clear Photo if Optional */}
            {allowEmpty && resolvedSrc ? (
              <button
                type="button"
                onClick={() => void handleClear()}
                className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus
              </button>
            ) : null}
          </div>

          {/* Choose Existing from Media Gallery */}
          {media.length > 0 ? (
            <div className="flex items-center gap-2">
              <select
                value=""
                onChange={(e) => {
                  const chosen = e.target.value;
                  if (chosen) void handleSelectGallery(chosen);
                }}
                className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 focus:border-[#C9A24D] focus:outline-none"
              >
                <option value="">-- Atau Pilih Cepat dari Galeri Media ({media.length} foto) --</option>
                {media.map((m) => (
                  <option key={m.id} value={m.url}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          {/* Optional Direct URL Input */}
          {showUrlInput ? (
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://... atau /images/nama-foto.jpg"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-[#C9A24D] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void handleApplyExternalUrl()}
                className="rounded-xl bg-[#0B1F3A] px-3.5 py-1.5 text-xs font-bold text-[#F3DC9B]"
              >
                Terapkan
              </button>
            </div>
          ) : null}

          {statusMsg ? (
            <p className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
              <Check className="h-3.5 w-3.5" />
              {statusMsg}
            </p>
          ) : null}

          {errorMsg ? (
            <p className="rounded-lg bg-red-100 px-2.5 py-1 text-[11px] font-bold text-red-700">
              {errorMsg}
            </p>
          ) : null}
        </div>
      </div>

      {resolvedSrc ? (
        <DocumentLightboxModal
          items={[
            {
              label,
              file: {
                id: `preview-${label}`,
                name: label,
                mimeType: 'image/jpeg',
                size: 0,
                url: resolvedSrc,
                uploadedAt: new Date().toISOString(),
              },
            },
          ]}
          activeIndex={lightboxOpen ? 0 : null}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </div>
  );
}
