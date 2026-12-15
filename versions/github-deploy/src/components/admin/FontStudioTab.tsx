'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Type,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import {
  DEFAULT_ELEMENT_FONTS,
  FONT_CATALOG,
  FONT_SLOT_GROUPS,
  FONT_STACK_MAP,
  type AllFontFamily,
  type ElementFontChoice,
  type ElementFonts,
  type FontSlotGroup,
} from '@/data/fontCatalog';

const SERIF_FONTS = FONT_CATALOG.filter((f) => f.category === 'Serif Luxury & Editorial');
const SANS_FONTS = FONT_CATALOG.filter((f) => f.category === 'Sans-Serif Modern & Bersih');

export function FontStudioTab() {
  const {
    config,
    updateThemeToken,
    updateElementFont,
    updateElementFontsBatch,
    updateConfig,
    commitCurrentConfig,
    setAdminPreviewFocus,
  } = useSite();

  const [openGroupId, setOpenGroupId] = useState<string>('font-header');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const safeFonts: ElementFonts = useMemo(
    () => ({ ...DEFAULT_ELEMENT_FONTS, ...(config.fonts || {}) }),
    [config.fonts]
  );

  const totalOverrides = useMemo(
    () => Object.values(safeFonts).filter((v) => v && v !== 'inherit').length,
    [safeFonts]
  );

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FONT_SLOT_GROUPS;
    return FONT_SLOT_GROUPS.map((group) => {
      const groupMatch =
        group.title.toLowerCase().includes(q) ||
        group.subtitle.toLowerCase().includes(q);
      if (groupMatch) return group;
      const matchingSlots = group.slots.filter((s) =>
        s.label.toLowerCase().includes(q)
      );
      return matchingSlots.length > 0 ? { ...group, slots: matchingSlots } : null;
    }).filter((g): g is FontSlotGroup => g !== null);
  }, [searchQuery]);

  const handleSave = async () => {
    await commitCurrentConfig();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleResetAllFonts = async () => {
    await updateConfig({
      ...config,
      theme: {
        ...config.theme,
        fontDisplay: 'Playfair Display',
        fontSans: 'Plus Jakarta Sans',
        fontScalePercent: 100,
      },
      fonts: DEFAULT_ELEMENT_FONTS,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleToggleGroup = (group: FontSlotGroup) => {
    const nextOpen = openGroupId === group.id ? '' : group.id;
    setOpenGroupId(nextOpen);
    if (nextOpen && group.previewTarget) {
      setAdminPreviewFocus(group.previewTarget, group.previewSectionId ?? null);
    }
  };

  const applyFontToEntireGroup = (group: FontSlotGroup, choice: ElementFontChoice) => {
    const patch: Partial<ElementFonts> = {};
    for (const slot of group.slots) {
      patch[slot.key] = choice;
    }
    updateElementFontsBatch(patch);
    if (group.previewTarget) {
      setAdminPreviewFocus(group.previewTarget, group.previewSectionId ?? null);
    }
  };

  const resolveEffectiveFontName = (
    choice: ElementFontChoice,
    fallbackRole: 'display' | 'sans'
  ): AllFontFamily => {
    if (choice && choice !== 'inherit') return choice;
    return fallbackRole === 'display' ? config.theme.fontDisplay : config.theme.fontSans;
  };

  return (
    <div className="space-y-5">
      {/* Top Action Header */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-luxury-display text-lg font-bold text-slate-900 sm:text-xl">
              Studio Font &amp; Tipografi (Semua Teks Tanpa Terkecuali)
            </h2>
            <span className="rounded-full bg-[#0B1F3A] px-2.5 py-0.5 text-[10px] font-bold text-[#F3DC9B]">
              14 Bagian • 54 Elemen Teks
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Ubah jenis font secara global maupun spesifik per bagian (Header, Menu, Hero, Program, QRIS, Artikel, Form Daftar, Legal, Footer, dll.) dan lihat hasilnya langsung di Live Preview sebelah kanan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetAllFonts}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Semua Font
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
          >
            {savedToast ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
            {savedToast ? 'Font Tersimpan!' : 'Simpan Pengaturan Font'}
          </button>
        </div>
      </div>

      {/* Master Global Fonts + Scale */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6F0E1] text-[#9C7624]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Font Master Global &amp; Skala Ukuran Teks
              </h3>
              <p className="text-[11px] text-slate-500">
                Menjadi font dasar bagi seluruh elemen yang disetel ke &ldquo;Ikuti Font Global&rdquo; ({54 - totalOverrides} elemen mengikuti global, {totalOverrides} elemen dikustom khusus).
              </p>
            </div>
          </div>

          {totalOverrides > 0 ? (
            <button
              type="button"
              onClick={() => updateElementFontsBatch(DEFAULT_ELEMENT_FONTS)}
              className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-900 hover:bg-amber-100"
            >
              Seragamkan Semua ke Font Global ({totalOverrides} override)
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Master Heading Font */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Font Judul / Heading Global (Default)
            </label>
            <select
              value={config.theme.fontDisplay}
              onChange={(e) =>
                updateThemeToken('fontDisplay', e.target.value as AllFontFamily)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-[#C9A24D] focus:outline-none"
            >
              <optgroup label="Serif Luxury & Editorial">
                {SERIF_FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.value} — {f.tag}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Sans-Serif Modern & Bersih">
                {SANS_FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.value} — {f.tag}
                  </option>
                ))}
              </optgroup>
            </select>
            <div
              className="mt-2.5 truncate rounded-lg border border-slate-200 bg-white px-3 py-2 text-base font-bold text-[#0B1F3A]"
              style={{ fontFamily: FONT_STACK_MAP[config.theme.fontDisplay] }}
            >
              Insan Harapan Indonesia — Kelas Belajar Online
            </div>
          </div>

          {/* Master Body Font */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Font Teks / Body &amp; UI Global (Default)
            </label>
            <select
              value={config.theme.fontSans}
              onChange={(e) =>
                updateThemeToken('fontSans', e.target.value as AllFontFamily)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-[#C9A24D] focus:outline-none"
            >
              <optgroup label="Sans-Serif Modern & Bersih">
                {SANS_FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.value} — {f.tag}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Serif Luxury & Editorial">
                {SERIF_FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.value} — {f.tag}
                  </option>
                ))}
              </optgroup>
            </select>
            <div
              className="mt-2.5 truncate rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
              style={{ fontFamily: FONT_STACK_MAP[config.theme.fontSans] }}
            >
              Program kesetaraan Paket A, B, dan C fleksibel 100% online dari mana saja.
            </div>
          </div>
        </div>

        {/* Global Font Scale */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Skala Ukuran Font Seluruh Website</span>
            <span className="font-mono font-bold text-[#0B1F3A]">
              {config.theme.fontScalePercent || 100}%
            </span>
          </div>
          <input
            type="range"
            min={88}
            max={116}
            step={2}
            value={config.theme.fontScalePercent || 100}
            onChange={(e) => updateThemeToken('fontScalePercent', Number(e.target.value))}
            className="mt-2 w-full accent-[#C9A24D]"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-400">
            <span>Kompak (88%)</span>
            <span>Standar Ideal (100%)</span>
            <span>Besar (116%)</span>
          </div>
        </div>
      </div>

      {/* Search Bar for Granular Sections */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari bagian teks yang ingin diubah fontnya (contoh: header, menu, artikel, qris, biaya, form, footer...)"
          className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-xs font-medium text-slate-900 shadow-sm focus:border-[#C9A24D] focus:outline-none"
        />
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      {/* 14 Granular Font Section Accordions (All 54 Elements Without Exception) */}
      <div className="space-y-3">
        {filteredGroups.map((group) => {
          const isOpen = Boolean(searchQuery.trim()) || openGroupId === group.id;
          const groupOverrides = group.slots.filter(
            (s) => safeFonts[s.key] && safeFonts[s.key] !== 'inherit'
          ).length;

          return (
            <div
              key={group.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => handleToggleGroup(group)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A]/5 text-[#0B1F3A]">
                    <Type className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 sm:text-sm">
                        {group.title}
                      </span>
                      {groupOverrides > 0 ? (
                        <span className="rounded-full bg-[#C9A24D]/25 px-2 py-0.5 text-[10px] font-bold text-[#7D5B14]">
                          {groupOverrides} font khusus aktif
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 sm:inline-block">
                    {group.slots.length} elemen teks
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen ? (
                <div className="space-y-4 border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  {/* Quick Apply to Entire Section Bar */}
                  <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#C9A24D]/40 bg-[#FAF6EC] p-3 sm:flex-row sm:items-center">
                    <span className="text-xs font-bold text-[#0B1F3A]">
                      Ubah Sekaligus Seluruh Teks di Bagian Ini:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        defaultValue=""
                        onChange={(e) => {
                          const val = e.target.value as ElementFontChoice | '';
                          if (!val) return;
                          applyFontToEntireGroup(group, val);
                          e.target.value = '';
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-[#C9A24D] focus:outline-none"
                      >
                        <option value="">-- Pilih Font untuk Seluruh Bagian Ini --</option>
                        <option value="inherit">Ikuti Font Master Global</option>
                        <optgroup label="Serif Luxury & Editorial">
                          {SERIF_FONTS.map((f) => (
                            <option key={f.value} value={f.value}>
                              {f.value}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Sans-Serif Modern & Bersih">
                          {SANS_FONTS.map((f) => (
                            <option key={f.value} value={f.value}>
                              {f.value}
                            </option>
                          ))}
                        </optgroup>
                      </select>

                      {groupOverrides > 0 ? (
                        <button
                          type="button"
                          onClick={() => applyFontToEntireGroup(group, 'inherit')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset Bagian
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {/* Individual Element Font Slots */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {group.slots.map((slot) => {
                      const currentChoice = safeFonts[slot.key] || 'inherit';
                      const effectiveFont = resolveEffectiveFontName(
                        currentChoice,
                        slot.fallbackRole
                      );
                      const isOverridden = currentChoice !== 'inherit';
                      const globalFallbackName =
                        slot.fallbackRole === 'display'
                          ? config.theme.fontDisplay
                          : config.theme.fontSans;

                      return (
                        <div
                          key={slot.key}
                          className={`rounded-xl border bg-white p-3.5 transition-all ${
                            isOverridden
                              ? 'border-[#C9A24D] ring-1 ring-[#C9A24D]/40'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="mb-2 flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs font-bold text-slate-900">
                                {slot.label}
                              </div>
                              <div className="mt-0.5 text-[10px] text-slate-500">
                                {isOverridden ? (
                                  <span className="font-bold text-[#9C7624]">
                                    Kustom: {currentChoice}
                                  </span>
                                ) : (
                                  <span>
                                    Mengikuti Global ({globalFallbackName})
                                  </span>
                                )}
                              </div>
                            </div>

                            {isOverridden ? (
                              <button
                                type="button"
                                title="Kembalikan ke Font Global"
                                onClick={() => updateElementFont(slot.key, 'inherit')}
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                              </button>
                            ) : null}
                          </div>

                          <select
                            value={currentChoice}
                            onChange={(e) => {
                              updateElementFont(
                                slot.key,
                                e.target.value as ElementFontChoice
                              );
                              if (group.previewTarget) {
                                setAdminPreviewFocus(
                                  group.previewTarget,
                                  group.previewSectionId ?? null
                                );
                              }
                            }}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-[#C9A24D] focus:bg-white focus:outline-none"
                          >
                            <option value="inherit">
                              Ikuti Font Global ({globalFallbackName})
                            </option>
                            <optgroup label="Serif Luxury & Editorial">
                              {SERIF_FONTS.map((f) => (
                                <option key={f.value} value={f.value}>
                                  {f.value} — {f.tag}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Sans-Serif Modern & Bersih">
                              {SANS_FONTS.map((f) => (
                                <option key={f.value} value={f.value}>
                                  {f.value} — {f.tag}
                                </option>
                              ))}
                            </optgroup>
                          </select>

                          <div
                            className="mt-2 truncate rounded-lg border border-slate-100 bg-slate-50/80 px-2.5 py-1.5 text-xs text-[#0B1F3A]"
                            style={{ fontFamily: FONT_STACK_MAP[effectiveFont] }}
                          >
                            Contoh Teks: Insan Harapan Indonesia ({effectiveFont})
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
