'use client';

import React, { useState } from 'react';
import {
  Check,
  Monitor,
  RotateCcw,
  Save,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DEFAULT_LUXURY_THEME, LUXURY_THEME_PRESETS } from '@/data/defaultConfig';
import type { ThemeTokens } from '@/types/site';

interface ColorField {
  key: keyof ThemeTokens;
  label: string;
  type?: 'color' | 'range';
  min?: number;
  max?: number;
  unit?: string;
}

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
    subtitle: 'Strip bagian atas (Header Card) dan bawah (Footer Card) pada kartu Program, Biaya, Profil, & Testimoni',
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
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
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

  const previewWidthClass =
    previewViewport === 'mobile'
      ? 'max-w-[360px]'
      : previewViewport === 'tablet'
        ? 'max-w-[600px]'
        : 'w-full';

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-xl font-bold text-slate-900">
            Kustomisasi Warna &amp; Tipografi (Semua Elemen Tanpa Terkecuali)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Setiap perubahan langsung diterapkan secara live ke seluruh website. Klik <strong>Simpan Tema</strong> untuk menyimpan permanen.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleApplyPreset(DEFAULT_LUXURY_THEME)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Default
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
          >
            {savedToast ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
            {savedToast ? 'Tema Tersimpan!' : 'Simpan Tema'}
          </button>
        </div>
      </div>

      {/* Luxury Presets + Font Selectors */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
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
                    className="h-7 w-7 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: preset.tokens.heroBgStart }}
                  />
                  <span
                    className="h-7 w-7 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: preset.tokens.accentGold }}
                  />
                  <span
                    className="h-7 w-7 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: preset.tokens.pageBg }}
                  />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900">{preset.name}</div>
                  <div className="truncate text-[11px] text-slate-500">{preset.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Tipografi Luxury
          </p>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Font Heading / Display
              </label>
              <select
                value={config.theme.fontDisplay}
                onChange={(e) =>
                  updateThemeToken(
                    'fontDisplay',
                    e.target.value as ThemeTokens['fontDisplay']
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold"
              >
                <option value="Playfair Display">Playfair Display (Editorial Luxury)</option>
                <option value="Cormorant Garamond">Cormorant Garamond (High Luxury)</option>
                <option value="Plus Jakarta Sans">Plus Jakarta Sans (Modern Clean)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Font Body / UI
              </label>
              <select
                value={config.theme.fontSans}
                onChange={(e) =>
                  updateThemeToken('fontSans', e.target.value as ThemeTokens['fontSans'])
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold"
              >
                <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                <option value="Inter">Inter</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Granular Color Accordion + Live Interactive Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: All 8 Granular Color Groups */}
        <div className="space-y-3 xl:col-span-7">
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
                  className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-slate-50"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{group.title}</div>
                    <div className="text-[11px] text-slate-500">{group.subtitle}</div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    {group.fields.length} elemen
                  </span>
                </button>

                {isOpen ? (
                  <div className="grid grid-cols-1 gap-3 border-t border-slate-200 bg-slate-50/60 p-5 sm:grid-cols-2">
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
                            <div className="truncate text-xs font-semibold text-slate-800">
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
                              className="mt-0.5 w-24 rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] uppercase text-slate-600"
                            />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={String(val).startsWith('#') ? String(val) : '#0B1F3A'}
                              onChange={(e) =>
                                updateThemeToken(
                                  field.key,
                                  e.target.value as ThemeTokens[typeof field.key]
                                )
                              }
                              className="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-transparent p-0.5"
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

        {/* Right: Sticky Live Component Preview with Desktop / Tablet / Mobile switcher */}
        <div className="xl:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Live Visual Preview
              </span>
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                {[
                  { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
                  { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
                  { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' },
                ].map((vp) => {
                  const Icon = vp.icon;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setPreviewViewport(vp.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                        previewViewport === vp.id
                          ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                          : 'text-slate-600'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {vp.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2">
              <div
                className={`${previewWidthClass} overflow-hidden rounded-xl border shadow-md transition-all duration-300`}
                style={{
                  backgroundColor: 'var(--ihi-page-bg)',
                  borderColor: 'var(--ihi-border-color)',
                }}
              >
                {/* Preview Navbar */}
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{
                    backgroundColor: 'var(--ihi-navbar-bg)',
                    backdropFilter: 'blur(var(--ihi-navbar-blur))',
                  }}
                >
                  <span
                    className="font-luxury-display text-xs font-bold"
                    style={{ color: 'var(--ihi-navbar-title)' }}
                  >
                    {config.header.brandTitle}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px]" style={{ color: 'var(--ihi-navbar-link)' }}>
                      Program
                    </span>
                    <span
                      className="rounded-md px-2.5 py-1 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-navbar-cta-bg)',
                        color: 'var(--ihi-navbar-cta-text)',
                      }}
                    >
                      {config.header.ctaButtonLabel}
                    </span>
                  </div>
                </div>

                {/* Preview Hero */}
                <div
                  className="p-4"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--ihi-hero-bg-start), var(--ihi-hero-bg-end))',
                  }}
                >
                  <span
                    className="inline-block rounded px-2 py-0.5 text-[9px] font-bold"
                    style={{
                      backgroundColor: 'var(--ihi-hero-badge-bg)',
                      color: 'var(--ihi-hero-badge-text)',
                    }}
                  >
                    {config.hero.eyebrow}
                  </span>
                  <h4
                    className="font-luxury-display mt-2 text-base font-bold leading-snug"
                    style={{ color: 'var(--ihi-hero-headline)' }}
                  >
                    {config.hero.headline}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span
                      className="rounded-lg px-3 py-1.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-hero-primary-bg)',
                        color: 'var(--ihi-hero-primary-text)',
                      }}
                    >
                      Konsultasi WA
                    </span>
                    <span
                      className="rounded-lg px-3 py-1.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-hero-secondary-bg)',
                        color: 'var(--ihi-hero-secondary-text)',
                      }}
                    >
                      Daftar Sekarang
                    </span>
                  </div>
                </div>

                {/* Preview Cardbox + Header Card + Glass Card + Footer Card */}
                <div className="space-y-3 p-4">
                  <div className="ihi-card overflow-hidden rounded-2xl">
                    <div className="ihi-header-card px-4 py-2.5 text-xs font-bold">
                      Header Card — Paket C (Setara SMA)
                    </div>
                    <div className="space-y-2 p-4">
                      <p className="text-[11px]" style={{ color: 'var(--ihi-text-secondary)' }}>
                        Contoh tampilan Cardbox &amp; Glass Card secara real-time.
                      </p>
                      <div className="ihi-glass-card rounded-xl p-2.5 text-[11px] font-semibold">
                        Glass Card — Blur &amp; Opacity Dinamis
                      </div>
                    </div>
                    <div className="ihi-footer-card flex items-center justify-between px-4 py-2.5 text-[10px]">
                      <span>Footer Card</span>
                      <span
                        className="rounded-md px-2.5 py-1 font-bold"
                        style={{
                          backgroundColor: 'var(--ihi-footer-card-btn-bg)',
                          color: 'var(--ihi-footer-card-btn-text)',
                        }}
                      >
                        Tombol
                      </span>
                    </div>
                  </div>

                  {/* Preview Tabs */}
                  <div className="flex gap-1.5">
                    <span
                      className="rounded-lg px-3 py-1 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-tab-active-bg)',
                        color: 'var(--ihi-tab-active-text)',
                      }}
                    >
                      Tab Aktif
                    </span>
                    <span
                      className="rounded-lg px-3 py-1 text-[10px] font-bold"
                      style={{
                        backgroundColor: 'var(--ihi-tab-inactive-bg)',
                        color: 'var(--ihi-tab-inactive-text)',
                        border: '1px solid var(--ihi-card-border)',
                      }}
                    >
                      Tab Non-Aktif
                    </span>
                  </div>
                </div>

                {/* Preview Footer */}
                <div
                  className="px-4 py-3 text-[10px]"
                  style={{
                    backgroundColor: 'var(--ihi-footer-bg)',
                    color: 'var(--ihi-footer-text)',
                  }}
                >
                  <div className="font-bold" style={{ color: 'var(--ihi-footer-heading)' }}>
                    Footer Website
                  </div>
                  <div className="mt-0.5 opacity-80">{config.footer.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
