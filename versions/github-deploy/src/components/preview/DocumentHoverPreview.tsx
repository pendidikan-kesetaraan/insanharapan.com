'use client';

import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Eye, FileText, Maximize2 } from 'lucide-react';
import { formatFileSize } from '@/lib/age';
import type { UploadedFileRef } from '@/types/site';

interface DocumentHoverPreviewProps {
  file: UploadedFileRef;
  label?: string;
  onOpenLightbox?: () => void;
  compact?: boolean;
}

/**
 * Displays an uploaded file thumbnail & name with AUTOMATIC floating hover preview
 * right in front of the viewport (smart boundary clamping, image & PDF support)
 * and click-to-lightbox fullscreen preview.
 */
export function DocumentHoverPreview({
  file,
  label,
  onOpenLightbox,
  compact = false,
}: DocumentHoverPreviewProps) {
  const [hovered, setHovered] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 80, left: 80 });
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const isPdf =
    file.mimeType === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  const updatePopupPosition = (clientX?: number, clientY?: number) => {
    if (typeof window === 'undefined') return;
    const popupWidth = 360;
    const popupHeight = 320;
    const margin = 16;

    let anchorX = clientX ?? 0;
    let anchorY = clientY ?? 0;

    if ((!clientX && !clientY) && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      anchorX = rect.right;
      anchorY = rect.top;
    }

    let left = anchorX + 20;
    if (left + popupWidth + margin > window.innerWidth) {
      left = Math.max(margin, anchorX - popupWidth - 20);
    }

    let top = anchorY - 40;
    if (top + popupHeight + margin > window.innerHeight) {
      top = Math.max(margin, window.innerHeight - popupHeight - margin);
    }
    if (top < margin) top = margin;

    setCoords({ top, left });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePopupPosition(e.clientX, e.clientY);
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hovered) {
      updatePopupPosition(e.clientX, e.clientY);
    }
  };

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(false)}
        onClick={() => {
          setHovered(false);
          onOpenLightbox?.();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setHovered(false);
            onOpenLightbox?.();
          }
        }}
        title="Arahkan kursor untuk preview otomatis, klik untuk tampilan penuh (Lightbox)"
        className={`group flex cursor-pointer items-center gap-3 rounded-xl border transition-all duration-200 hover:border-[#C9A24D] hover:shadow-md ${
          compact ? 'px-2.5 py-2' : 'p-2.5'
        }`}
        style={{
          backgroundColor: 'var(--ihi-surface-bg)',
          borderColor: 'var(--ihi-border-color)',
        }}
      >
        {/* Thumbnail */}
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
          {isPdf ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-red-50 text-red-700">
              <FileText className="h-5 w-5" />
              <span className="text-[8px] font-bold">PDF</span>
            </div>
          ) : (
            <img
              src={file.url}
              alt={file.name}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
            />
          )}
        </div>

        {/* File Info */}
        <div className="min-w-0 flex-1 text-left">
          {label ? (
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9C7624]">
              {label}
            </div>
          ) : null}
          <div
            className="truncate text-xs font-semibold group-hover:underline sm:text-sm"
            style={{ color: 'var(--ihi-text-primary)' }}
          >
            {file.name}
          </div>
          <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--ihi-text-muted)' }}>
            <span>{formatFileSize(file.size)}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#0F9D76]">
              <Eye className="h-3 w-3" />
              Hover / Klik Preview
            </span>
          </div>
        </div>

        <div className="shrink-0 rounded-lg bg-[#0B1F3A]/5 p-1.5 text-[#0B1F3A] transition-colors group-hover:bg-[#0B1F3A] group-hover:text-[#F3DC9B]">
          <Maximize2 className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Automatic Floating Hover Preview Portal */}
      {hovered && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="pointer-events-none fixed z-[9990] hidden w-[360px] overflow-hidden rounded-2xl border border-[#C9A24D]/60 bg-[#071428]/95 shadow-2xl backdrop-blur-xl md:block"
              style={{
                top: `${coords.top}px`,
                left: `${coords.left}px`,
              }}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-xs text-white">
                <span className="truncate font-bold text-[#F3DC9B]">
                  {label || 'Preview Dokumen'}
                </span>
                <span className="shrink-0 text-[10px] text-slate-300">Klik untuk Lightbox</span>
              </div>
              <div className="flex h-[240px] w-full items-center justify-center bg-slate-950/60 p-2">
                {isPdf ? (
                  <iframe
                    src={`${file.url}#toolbar=0&navpanes=0&scrollbar=0`}
                    title={file.name}
                    className="h-full w-full rounded-lg bg-white"
                  />
                ) : (
                  <img
                    src={file.url}
                    alt={file.name}
                    className="max-h-full max-w-full rounded-lg object-contain"
                  />
                )}
              </div>
              <div className="flex items-center justify-between bg-[#0B1F3A] px-3.5 py-2 text-[11px] text-slate-300">
                <span className="truncate pr-2">{file.name}</span>
                <span className="shrink-0 font-semibold text-[#E5C97B]">
                  {formatFileSize(file.size)}
                </span>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
