'use client';

import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatFileSize } from '@/lib/age';
import type { UploadedFileRef } from '@/types/site';

export interface LightboxItem {
  label: string;
  file: UploadedFileRef;
}

interface DocumentLightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate?: (index: number) => void;
}

export function DocumentLightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: DocumentLightboxModalProps) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
    setRotation(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNavigate && activeIndex !== null && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && onNavigate && activeIndex !== null && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onNavigate, activeIndex, items.length]);

  const isPdf =
    current?.file.mimeType === 'application/pdf' ||
    current?.file.name.toLowerCase().endsWith('.pdf');

  return (
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#050C18]/92 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${current.label}`}
        >
          {/* Top Toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#071428]/90 px-4 py-3 text-white sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#C9A24D]/20 px-2 py-0.5 text-[11px] font-bold text-[#F3DC9B]">
                  {current.label}
                </span>
                {items.length > 1 && activeIndex !== null ? (
                  <span className="text-xs text-slate-400">
                    {activeIndex + 1} / {items.length}
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-300">
                {current.file.name} • {formatFileSize(current.file.size)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {!isPdf ? (
                <>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/15"
                    title="Perkecil"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[44px] text-center text-xs font-semibold">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/15"
                    title="Perbesar"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRotation((r) => (r + 90) % 360)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/15"
                    title="Putar 90°"
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                </>
              ) : null}
              <a
                href={current.file.url}
                download={current.file.name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C9A24D] px-3 text-xs font-bold text-[#071428] hover:bg-[#DEC074]"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Unduh</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 hover:bg-red-500/80"
                title="Tutup (ESC)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Preview Canvas */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && onNavigate && activeIndex !== null ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Dokumen Sebelumnya"
                  className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071428]/80 text-white hover:bg-[#C9A24D] hover:text-[#071428] sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % items.length)}
                  aria-label="Dokumen Berikutnya"
                  className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071428]/80 text-white hover:bg-[#C9A24D] hover:text-[#071428] sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}

            {isPdf ? (
              <div className="flex h-[78vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl">
                <iframe
                  src={current.file.url}
                  title={current.file.name}
                  className="h-full w-full"
                />
                <div className="flex items-center justify-between bg-slate-900 px-4 py-2 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-[#C9A24D]" />
                    Preview PDF Langsung
                  </span>
                  <a
                    href={current.file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#E5C97B] underline"
                  >
                    Buka di Tab Baru
                  </a>
                </div>
              </div>
            ) : (
              <img
                src={current.file.url}
                alt={current.file.name}
                style={{
                  transform: `scale(${zoom}) rotate(${rotation}deg)`,
                  transition: 'transform 0.2s ease',
                }}
                className="max-h-[80vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
              />
            )}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
