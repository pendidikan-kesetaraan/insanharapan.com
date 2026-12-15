'use client';

import React, { useState } from 'react';
import {
  Check,
  RotateCcw,
  Save,
  Sparkles,
  Type,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DEFAULT_LUXURY_THEME, LUXURY_THEME_PRESETS } from '@/data/defaultConfig';
import type { BodyFontOption, DisplayFontOption, ThemeTokens } from '@/types/site';

interface ColorField {
  key: keyof ThemeTokens;
  label: string;
  type?: 'color' | 'range';
  min?: number;
  max?: number;
  unit?: string;
}

const DISPLAY_FONTS: { value: DisplayFontOption; tag: string; sample: string; family: string }[] = [
  { value: 'Playfair Display', tag: 'Luxury Editorial Serif', sample: 'Insan Harapan', family: "'Playfair Display', Georgia, serif" },
  { value: 'Cormorant Garamond', tag: 'High-Prestige Serif', sample: 'Insan Harapan', family: "'Cormorant Garamond', Georgia, serif" },
  { value: 'Lora', tag: 'Warm Academic Serif', sample: 'Insan Harapan', family: "'Lora', Georgia, serif" },
  { value: 'Montserrat', tag: 'Bold Modern Geometric', sample: 'Insan Harapan', family: "'Montserrat', sans-serif" },
  { value: 'Poppins', tag: 'Friendly Contemporary', sample: 'Insan Harapan', family: "'Poppins', sans-serif" },
  { value: 'Plus Jakarta Sans', tag: 'Clean Modern Sans', sample: 'Insan Harapan', family: "'Plus Jakarta Sans', sans-serif" },
];

const BODY_FONTS: { value: BodyFontOption; tag: string; family: string }[] = [
  { value: 'Plus Jakarta Sans', tag: 'Modern & Tajam (Default)', family: "'Plus Jakarta Sans', sans-serif" },
  { value: 'Inter', tag: 'Sangat Bersih di Mobile', family: "'Inter', sans-serif" },
  { value: 'DM Sans', tag: 'Elegan & Ringan', family: "'DM Sans', sans-serif" },
  { value: 'Poppins', tag: 'Modern & Bulat Ramah', family: "'Poppins', sans-serif" },
  { value: 'Nunito Sans', tag: 'Hangat & Mudah Dibaca', family: "'Nunito Sans', sans-serif" },
];

const COLOR_GROUPS: { id: string; title: string; subtitle: string; fields: ColorField[] }[] = [
  {
    id: 'global',
    title: '1. Global Background, Permukaan, Teks & Aksen',
    subtitle: 'Warna dasar halaman, section bergantian, tipografi, border, dan emas aksen',
    fields: [
      { key: 'pageBg', label: 'Background Halaman Utama' },
      { key: 'pageBgAlt', label: 'Background Section Alternatif' },
      { key: 'surfaceBg', label: 'Surface / Panel Dasar' },
      { key: 'textPrimary', label: 'Teks Utama (Heading)' },
      { key: 'textSecondary', label: 'Teks Paragraf / Body' },
      { key: 'textMuted', label: 'Teks Sekunder / Muted' },
      { key: 'borderColor', label: 'Garis Border / Divider' },
      { key: 'accentGold', label: 'Warna Aksen Luxury (Gold)' },
      { key: 'accentGoldHover', label: 'Warna Aksen Hover' },
    ],
  },
  {
    id: 'navbar',
    title: '2. Header / Navbar & Tombol Menu',
    subtitle: 'Warna latar header, blur kaca, judul header, link menu, tombol CTA & drawer mobile',
    fields: [
      { key: 'navbarBg', label: 'Background Header / Navbar' },
      { key: 'navbarScrolledBg', label: 'Background Navbar Saat Scroll' },
      { key: 'navbarOpacity', label: 'Opacity Navbar', type: 'range', min: 20, max: 100, unit: '%' },
      { key: 'navbarBlurPx', label: 'Glass Blur Navbar', type: 'range', min: 0, max: 32, unit: 'px' },
      { key: 'navbarTitleColor', label: 'Warna Judul Header' },
      { key: 'navbarLinkColor', label: 'Warna Teks Tombol Menu' },
      { key: 'navbarLinkHoverColor', label: 'Warna Hover Menu Navigasi' },
      { key: 'navbarCtaBg', label: 'Background Tombol CTA Navbar' },
      { key: 'navbarCtaText', label: 'Teks Tombol CTA Navbar' },
      { key: 'navbarCtaBorder', label: 'Border Tombol CTA Navbar' },
      { key: 'navbarCtaHoverBg', label: 'Hover Tombol CTA Navbar' },
      { key: 'mobileDrawerBg', label: 'Background Menu Drawer Mobile' },
      { key: 'mobileDrawerText', label: 'Teks Menu Drawer Mobile' },
    ],
  },
  {
    id: 'hero',
    title: '3. Hero Section & Hero Glass Card',
    subtitle: 'Gradasi latar Hero, overlay gambar, headline, dual CTA, dan kartu kaca Hero',
    fields: [
      { key: 'heroBgStart', label: 'Hero Background Awal (Gradasi)' },
      { key: 'heroBgEnd', label: 'Hero Background Akhir (Gradasi)' },
      { key: 'heroOverlayColor', label: 'Warna Overlay Gambar Hero' },
      { key: 'heroOverlayOpacity', label: 'Opacity Overlay Hero', type: 'range', min: 0, max: 90, unit: '%' },
      { key: 'heroEyebrowColor', label: 'Warna Teks Eyebrow Hero' },
      { key: 'heroBadgeBg', label: 'Background Trust Badge Hero' },
      { key: 'heroBadgeText', label: 'Teks Trust Badge Hero' },
      { key: 'heroHeadlineColor', label: 'Warna Headline (H1) Hero' },
      { key: 'heroSubheadlineColor', label: 'Warna Sub-headline Hero' },
      { key: 'heroPrimaryBtnBg', label: 'Background CTA Utama (WA)' },
      { key: 'heroPrimaryBtnText', label: 'Teks CTA Utama (WA)' },
      { key: 'heroSecondaryBtnBg', label: 'Background CTA Sekunder (Daftar)' },
      { key: 'heroSecondaryBtnText', label: 'Teks CTA Sekunder' },
      { key: 'heroSecondaryBtnBorder', label: 'Border CTA Sekunder' },
      { key: 'heroGlassBg', label: 'Background Hero Glass Card' },
      { key: 'heroGlassBorder', label: 'Border Hero Glass Card' },
      { key: 'heroGlassText', label: 'Teks Hero Glass Card' },
    ],
  },
  {
    id: 'cardbox',
    title: '4. Cardbox (Seluruh Kartu Konten)',
    subtitle: 'Warna latar kartu, hover, border, shadow, ikon box, dan badge kartu',
    fields: [
      { key: 'cardBg', label: 'Background Cardbox' },
      { key: 'cardHoverBg', label: 'Background Cardbox Saat Hover' },
      { key: 'cardBorder', label: 'Border Cardbox' },
      { key: 'cardShadowColor', label: 'Warna Shadow Cardbox' },
      { key: 'cardIconBg', label: 'Background Kotak Ikon' },
      { key: 'cardIconColor', label: 'Warna Ikon Kartu' },
      { key: 'cardBadgeBg', label: 'Background Badge Kartu' },
      { key: 'cardBadgeText', label: 'Teks Badge Kartu' },
    ],
  },
  {
    id: 'glasscard',
    title: '5. Glass Card (Seluruh Elemen Glassmorphism)',
    subtitle: 'Warna kaca, transparansi, intensitas blur, border kaca, dan teks di dalam glass card',
    fields: [
      { key: 'glassCardBg', label: 'Warna Dasar Glass Card' },
      { key: 'glassCardOpacity', label: 'Opacity Glass Card', type: 'range', min: 10, max: 100, unit: '%' },
      { key: 'glassCardBlurPx', label: 'Backdrop Blur Glass Card', type: 'range', min: 0, max: 36, unit: 'px' },
      { key: 'glassCardBorder', label: 'Border Glass Card' },
      { key: 'glassCardText', label: 'Teks Glass Card' },
    ],
  },
  {
    id: 'headerfootercard',
    title: '6. Header Card & Footer Card',
    subtitle: 'Strip bagian atas (Header Card) dan bawah (Footer Card) pada kartu Program, Biaya, QRIS, Profil, & Testimoni',
    fields: [
      { key: 'headerCardBg', label: 'Background Header Card' },
      { key: 'headerCardText', label: 'Teks Utama Header Card' },
      { key: 'headerCardSubtext', label: 'Subteks / Badge Header Card' },
      { key: 'headerCardBorder', label: 'Border Header Card' },
      { key: 'footerCardBg', label: 'Background Footer Card' },
      { key: 'footerCardText', label: 'Teks Footer Card' },
      { key: 'footerCardBorder', label: 'Border Footer Card' },
      { key: 'footerCardBtnBg', label: 'Background Tombol Footer Card' },
      { key: 'footerCardBtnText', label: 'Teks Tombol Footer Card' },
    ],
  },
  {
    id: 'interactive',
    title: '7. Tombol, Tab Persyaratan, FAQ, Form Input & Floating WA',
    subtitle: 'Seluruh tombol aksi, tab interaktif Paket A/B/C, accordion FAQ, dan field formulir',
    fields: [
      { key: 'primaryBtnBg', label: 'Primary Button Background' },
      { key: 'primaryBtnText', label: 'Primary Button Text' },
      { key: 'secondaryBtnBg', label: 'Secondary Button Background' },
      { key: 'secondaryBtnText', label: 'Secondary Button Text' },
      { key: 'secondaryBtnBorder', label: 'Secondary Button Border' },
      { key: 'whatsappBtnBg', label: 'Tombol WhatsApp Background' },
      { key: 'whatsappBtnText', label: 'Tombol WhatsApp Text' },
      { key: 'floatingWaBg', label: 'Floating WA Background' },
      { key: 'floatingWaIcon', label: 'Floating WA Ikon & Teks' },
      { key: 'floatingWaPulse', label: 'Floating WA Pulse Indicator' },
      { key: 'tabActiveBg', label: 'Tab Aktif Background' },
      { key: 'tabActiveText', label: 'Tab Aktif Text' },
      { key: 'tabInactiveBg', label: 'Tab Non-Aktif Background' },
      { key: 'tabInactiveText', label: 'Tab Non-Aktif Text' },
      { key: 'faqHeaderBg', label: 'FAQ Header Background' },
      { key: 'faqHeaderText', label: 'FAQ Header Text' },
      { key: 'faqBodyBg', label: 'FAQ Jawaban Background' },
      { key: 'faqBodyText', label: 'FAQ Jawaban Text' },
      { key: 'faqBorder', label: 'FAQ Border' },
      { key: 'inputBg', label: 'Form Input Background' },
      { key: 'inputText', label: 'Form Input Text' },
      { key: 'inputLabel', label: 'Form Label Text' },
      { key: 'inputBorder', label: 'Form Input Border' },
      { key: 'inputFocusRing', label: 'Form Focus Ring Color' },
      { key: 'inputError', label: 'Form Error Text Color' },
    ],
  },
  {
    id: 'footer',
    title: '8. Footer Website & Banner CTA Bawah',
    subtitle: 'Background footer, kartu CTA atas footer, heading, tautan, divider, dan bar copyright',
    fields: [
      { key: 'footerBg', label: 'Background Footer Utama' },
      { key: 'footerTopCardBg', label: 'Background Footer Top Card' },
      { key: 'footerTopCardText', label: 'Teks Footer Top Card' },
      { key: 'footerHeadingColor', label: 'Heading Kolom Footer' },
      { key: 'footerTextColor', label: 'Teks Deskripsi Footer' },
      { key: 'footerLinkColor', label: 'Warna Tautan Footer' },
      { key: 'footerLinkHoverColor', label: 'Hover Tautan Footer' },
      { key: 'footerDividerColor', label: 'Garis Pembatas Footer' },
      { key: 'footerCopyrightBg', label: 'Background Bar Copyright' },
      { key: 'footerCopyrightText', label: 'Teks Bar Copyright' },
    ],
  },
];

export function ThemeCustomizerTab() {
  const { config, updateConfig, updateThemeToken, commitCurrentConfig } = useSite();
  const [openGroup, setOpenGroup] = useState<string>('navbar');
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = async () => {
    await commitCurrentConfig();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleApplyPreset = async (tokens: ThemeTokens) => {
    await updateConfig({ ...config, theme: tokens });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-lg font-bold text-slate-900 sm:text-xl">
            Editor Jenis Font, Warna &amp; Desain (Semua Elemen)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Ubah jenis font maupun warna elemen apa pun dan lihat hasilnya langsung di panel <strong>Live Visual Preview</strong> sebelah kanan!
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleApplyPreset(DEFAULT_LUXURY_THEME)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
          >
            {savedToast ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
            {savedToast ? 'Tersimpan!' : 'Simpan Tema & Font'}
          </button>
        </div>
      </div>

      {/* FONT & TIPOGRAFI STUDIO */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6F0E1] text-[#9C7624]">
              <Type className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Pengaturan Jenis Font &amp; Tipografi</h3>
              <p className="text-[11px] text-slate-500">
                Pilih kombinasi font Heading &amp; Body secara visual — langsung berubah di preview sebelah kanan.
              </p>
            </div>
          </div>
        </div>

        {/* Display Font Cards */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Jenis Font Judul / Heading (6 Pilihan)
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DISPLAY_FONTS.map((f) => {
              const active = config.theme.fontDisplay === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => updateThemeToken('fontDisplay', f.value)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#C9A24D] bg-[#FAF6EC] ring-1 ring-[#C9A24D]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">{f.value}</span>
                    {active ? (
                      <span className="rounded-full bg-[#0B1F3A] px-2 py-0.5 text-[9px] font-bold text-[#F3DC9B]">
                        Aktif
                      </span>
                    ) : null}
                  </div>
                  <div
                    className="mt-1 text-lg font-bold text-[#0B1F3A]"
                    style={{ fontFamily: f.family }}
                  >
                    {f.sample}
                  </div>
                  <div className="text-[10px] text-slate-500">{f.tag}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body Font Cards */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Jenis Font Paragraf / Body &amp; Menu (5 Pilihan)
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {BODY_FONTS.map((f) => {
              const active = config.theme.fontSans === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => updateThemeToken('fontSans', f.value)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#C9A24D] bg-[#FAF6EC] ring-1 ring-[#C9A24D]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold text-slate-900"
                      style={{ fontFamily: f.family }}
                    >
                      {f.value}
                    </span>
                    {active ? (
                      <span className="rounded-full bg-[#0B1F3A] px-2 py-0.5 text-[9px] font-bold text-[#F3DC9B]">
                        Aktif
                      </span>
                    ) : null}
                  </div>
                  <p
                    className="mt-1 text-[11px] text-slate-600"
                    style={{ fontFamily: f.family }}
                  >
                    Kelas Belajar Online Kejar Paket A, B, dan C — {f.tag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Global Font Scale Slider */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Skala Ukuran Font Website</span>
            <span className="font-mono font-bold text-[#0B1F3A]">
              {config.theme.fontScalePercent || 100}%
            </span>
          </div>
          <input
            type="range"
            min={88}
            max={114}
            step={2}
            value={config.theme.fontScalePercent || 100}
            onChange={(e) => updateThemeToken('fontScalePercent', Number(e.target.value))}
            className="mt-2 w-full accent-[#C9A24D]"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-400">
            <span>Kompak (88%)</span>
            <span>Standar (100%)</span>
            <span>Besar (114%)</span>
          </div>
        </div>
      </div>

      {/* Luxury Presets */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-[#C9A24D]" />
          Preset Palet Luxury 1-Klik
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {Object.entries(LUXURY_THEME_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleApplyPreset(preset.tokens)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition-all hover:border-[#C9A24D] hover:bg-amber-50/30"
            >
              <div className="flex shrink-0 -space-x-1.5">
                <span
                  className="h-6 w-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: preset.tokens.heroBgStart }}
                />
                <span
                  className="h-6 w-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: preset.tokens.accentGold }}
                />
                <span
                  className="h-6 w-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: preset.tokens.pageBg }}
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-slate-900">{preset.name}</div>
                <div className="truncate text-[10px] text-slate-500">{preset.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* All 8 Granular Color Groups */}
      <div className="space-y-2.5">
        {COLOR_GROUPS.map((group) => {
          const isOpen = openGroup === group.id;
          return (
            <div
              key={group.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenGroup(isOpen ? '' : group.id)}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left hover:bg-slate-50"
              >
                <div className="pr-2">
                  <div className="text-xs font-bold text-slate-900 sm:text-sm">{group.title}</div>
                  <div className="text-[11px] text-slate-500">{group.subtitle}</div>
                </div>
                <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                  {group.fields.length} elemen
                </span>
              </button>

              {isOpen ? (
                <div className="grid grid-cols-1 gap-2.5 border-t border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2">
                  {group.fields.map((field) => {
                    const val = config.theme[field.key];
                    if (field.type === 'range') {
                      return (
                        <div
                          key={field.key}
                          className="rounded-xl border border-slate-200 bg-white p-3"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700">{field.label}</span>
                            <span className="font-mono font-bold text-[#0B1F3A]">
                              {String(val)}
                              {field.unit}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={field.min ?? 0}
                            max={field.max ?? 100}
                            value={Number(val)}
                            onChange={(e) =>
                              updateThemeToken(
                                field.key,
                                Number(e.target.value) as ThemeTokens[typeof field.key]
                              )
                            }
                            className="mt-2 w-full accent-[#C9A24D]"
                          />
                        </div>
                      );
                    }

                    return (
                      <div
                        key={field.key}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-semibold text-slate-800">
                            {field.label}
                          </div>
                          <input
                            type="text"
                            value={String(val)}
                            onChange={(e) =>
                              updateThemeToken(
                                field.key,
                                e.target.value as ThemeTokens[typeof field.key]
                              )
                            }
                            className="mt-0.5 w-20 rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-600"
                          />
                        </div>
                        <div className="flex items-center gap-1">
                          <input
                            type="color"
                            value={String(val).startsWith('#') ? String(val) : '#0B1F3A'}
                            onChange={(e) =>
                              updateThemeToken(
                                field.key,
                                e.target.value as ThemeTokens[typeof field.key]
                              )
                            }
                            className="h-8 w-10 cursor-pointer rounded-lg border border-slate-300 bg-transparent p-0.5"
                          />
                          <button
                            type="button"
                            title="Reset elemen ini"
                            onClick={() =>
                              updateThemeToken(
                                field.key,
                                DEFAULT_LUXURY_THEME[field.key] as ThemeTokens[typeof field.key]
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-slate-800"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
