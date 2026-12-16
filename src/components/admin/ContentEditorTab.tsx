'use client';

import React, { useState } from 'react';
import { Check, Plus, Save, Trash2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { AdminImageField } from './AdminImageField';
import type { SiteConfig } from '@/types/site';

export type SectionEditorTab =
  | 'hero'
  | 'header'
  | 'about'
  | 'programs'
  | 'requirements'
  | 'facilities'
  | 'testimonials'
  | 'pricing'
  | 'qris'
  | 'faq'
  | 'legal'
  | 'footer'
  | 'seo';

export function ContentEditorTab() {
  const { config, setLiveConfig, updateConfig, setAdminPreviewFocus } = useSite();
  const [tab, setTab] = useState<SectionEditorTab>('hero');
  const [saved, setSaved] = useState(false);

  const applyLive = (next: SiteConfig) => {
    setLiveConfig(next);
  };

  const commitAndFlash = async (next: SiteConfig) => {
    await updateConfig(next);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSave = async () => {
    await commitAndFlash(config);
  };

  const handleSelectTab = (nextTab: SectionEditorTab) => {
    setTab(nextTab);
    if (nextTab === 'hero' || nextTab === 'header') setAdminPreviewFocus('home', 'beranda');
    else if (nextTab === 'about') setAdminPreviewFocus('home', 'tentang');
    else if (nextTab === 'programs') setAdminPreviewFocus('home', 'program');
    else if (nextTab === 'requirements') setAdminPreviewFocus('home', 'persyaratan');
    else if (nextTab === 'facilities') setAdminPreviewFocus('home', 'fasilitas');
    else if (nextTab === 'testimonials') setAdminPreviewFocus('home', 'testimoni');
    else if (nextTab === 'pricing') setAdminPreviewFocus('home', 'biaya');
    else if (nextTab === 'qris') setAdminPreviewFocus('home', 'pembayaran');
    else if (nextTab === 'faq') setAdminPreviewFocus('home', 'faq');
    else if (nextTab === 'legal') setAdminPreviewFocus('legal', null);
    else setAdminPreviewFocus('home', null);
  };

  const tabs: { id: SectionEditorTab; label: string }[] = [
    { id: 'hero', label: 'Hero (Foto & Teks)' },
    { id: 'header', label: 'Header & Logo' },
    { id: 'about', label: 'Siapa Kami (Foto & Teks)' },
    { id: 'programs', label: 'Program (Foto & Kartu)' },
    { id: 'testimonials', label: 'Testimoni & Foto' },
    { id: 'qris', label: 'Pembayaran QRIS' },
    { id: 'requirements', label: 'Persyaratan' },
    { id: 'facilities', label: 'Fasilitas' },
    { id: 'pricing', label: 'Biaya & Promo' },
    { id: 'faq', label: 'FAQ' },
    { id: 'legal', label: 'Privacy & Terms' },
    { id: 'footer', label: 'Footer & Kontak' },
    { id: 'seo', label: 'SEO & Gambar Share' },
  ];

  const inputCls =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#C9A24D] focus:outline-none';
  const labelCls = 'mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600';

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-lg font-bold text-slate-900 sm:text-xl">
            Editor Foto, Teks, Header &amp; Panduan QRIS
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Ganti foto maupun teks di bagian mana pun — foto otomatis tersimpan saat diunggah dan langsung tampil di <strong>Live Preview</strong> sebelah kanan!
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
        >
          {saved ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
          {saved ? 'Tersimpan Permanen!' : 'Simpan Perubahan Teks'}
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleSelectTab(t.id)}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.id === 'qris' || t.id === 'hero' ? '★ ' : ''}
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {/* ==================== HERO (FOTO & TEKS) ==================== */}
        {tab === 'hero' && (
          <div className="space-y-5">
            <AdminImageField
              label="Foto Utama Hero (Bagian Kanan)"
              helperText="Ganti foto utama di sebelah kanan Hero Section. Foto langsung tersimpan otomatis begitu diunggah."
              value={config.hero.heroImageUrl}
              defaultUrl="/images/hero-study.jpg"
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  hero: { ...config.hero, heroImageUrl: newUrl },
                })
              }
            />

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
              <span className="text-xs font-bold text-slate-700">
                Mode Potongan Foto Utama Hero:
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'cover' as const, label: 'Penuh Proporsional (Cover)' },
                  { id: 'contain' as const, label: 'Utuh Tanpa Terpotong (Contain)' },
                ].map((opt) => {
                  const active = (config.hero.heroImageFit || 'cover') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        void commitAndFlash({
                          ...config,
                          hero: { ...config.hero, heroImageFit: opt.id },
                        })
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                          : 'border border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <AdminImageField
              label="Gambar Latar Belakang Hero (Opsional)"
              helperText="Jika diisi, gambar ini tampil di belakang seluruh latar Hero (diatur transparansi overlay-nya di menu Warna & Desain)."
              value={config.hero.heroBgImageUrl || ''}
              allowEmpty
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  hero: { ...config.hero, heroBgImageUrl: newUrl },
                })
              }
            />

            <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Teks Badge di Atas Foto Hero</label>
                <input
                  value={config.hero.heroImageOverlayText}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: { ...config.hero, heroImageOverlayText: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Alt Text Foto Hero (SEO)</label>
                <input
                  value={config.hero.heroImageAlt}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: { ...config.hero, heroImageAlt: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Kartu Kaca Bawah Foto Hero</label>
                <input
                  value={config.hero.heroCardTitle}
                  onChange={(e) =>
                    applyLive({ ...config, hero: { ...config.hero, heroCardTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Subjudul Kartu Kaca Bawah Foto Hero</label>
                <input
                  value={config.hero.heroCardSubtitle}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: { ...config.hero, heroCardSubtitle: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Kotak Statistik Foto Hero</label>
                <input
                  value={config.hero.heroCardStatLabel}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: { ...config.hero, heroCardStatLabel: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Nilai Kotak Statistik Foto Hero</label>
                <input
                  value={config.hero.heroCardStatValue}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: { ...config.hero, heroCardStatValue: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Eyebrow (Selamat datang di)</label>
                <input
                  value={config.hero.eyebrow}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, eyebrow: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Brand Line</label>
                <input
                  value={config.hero.brandLine}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, brandLine: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Trust Badge</label>
                <input
                  value={config.hero.trustBadge}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, trustBadge: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Headline Utama (H1)</label>
                <input
                  value={config.hero.headline}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, headline: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Sub-headline</label>
                <textarea
                  rows={3}
                  value={config.hero.subheadline}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, subheadline: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label CTA Utama (WhatsApp)</label>
                <input
                  value={config.hero.primaryCtaLabel}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, primaryCtaLabel: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label CTA Sekunder</label>
                <input
                  value={config.hero.secondaryCtaLabel}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, secondaryCtaLabel: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Nomor WhatsApp Konsultasi</label>
                <input
                  value={config.hero.whatsappNumber}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, whatsappNumber: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Template Pesan Otomatis WhatsApp</label>
                <textarea
                  rows={2}
                  value={config.hero.whatsappMessage}
                  onChange={(e) => applyLive({ ...config, hero: { ...config.hero, whatsappMessage: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>4 Poin Trust Bar (1 baris per poin)</label>
                <textarea
                  rows={4}
                  value={config.hero.trustIndicators.join('\n')}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      hero: {
                        ...config.hero,
                        trustIndicators: e.target.value.split('\n').filter(Boolean),
                      },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== HEADER & LOGO ==================== */}
        {tab === 'header' && (
          <div className="space-y-5">
            <AdminImageField
              label="Logo Brand Header & Footer"
              helperText="Upload gambar logo resmi (PNG transparan / JPG / SVG). Jika dikosongkan, otomatis menampilkan ikon toga emas luxury."
              value={config.header.logoUrl}
              allowEmpty
              aspect="square"
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  header: { ...config.header, logoUrl: newUrl },
                })
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Judul Header / Brand Title</label>
                <input
                  value={config.header.brandTitle}
                  onChange={(e) =>
                    applyLive({ ...config, header: { ...config.header, brandTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Sub-judul Header</label>
                <input
                  value={config.header.brandSubtitle}
                  onChange={(e) =>
                    applyLive({ ...config, header: { ...config.header, brandSubtitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Tombol Portal Siswa</label>
                <input
                  value={config.header.portalButtonLabel}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      header: { ...config.header, portalButtonLabel: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Tombol CTA Navbar</label>
                <input
                  value={config.header.ctaButtonLabel}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      header: { ...config.header, ctaButtonLabel: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="mb-3 flex items-center justify-between">
                <span className={labelCls}>Daftar Item Menu Navigasi</span>
                <button
                  type="button"
                  onClick={() =>
                    applyLive({
                      ...config,
                      header: {
                        ...config.header,
                        navItems: [
                          ...config.header.navItems,
                          { id: `nav-${Date.now()}`, label: 'Menu Baru', href: '/#beranda' },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
                >
                  <Plus className="h-3.5 w-3.5" /> Tambah Menu
                </button>
              </div>
              <div className="space-y-2">
                {config.header.navItems.map((item, idx) => (
                  <div key={item.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <input
                      value={item.label}
                      onChange={(e) => {
                        const navItems = [...config.header.navItems];
                        navItems[idx] = { ...item, label: e.target.value };
                        applyLive({ ...config, header: { ...config.header, navItems } });
                      }}
                      placeholder="Label menu"
                      className={`${inputCls} sm:col-span-5`}
                    />
                    <input
                      value={item.href}
                      onChange={(e) => {
                        const navItems = [...config.header.navItems];
                        navItems[idx] = { ...item, href: e.target.value };
                        applyLive({ ...config, header: { ...config.header, navItems } });
                      }}
                      placeholder="URL tujuan (misal: /#program)"
                      className={`${inputCls} sm:col-span-6`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        applyLive({
                          ...config,
                          header: {
                            ...config.header,
                            navItems: config.header.navItems.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      className="flex items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 sm:col-span-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== SIAPA KAMI (FOTO & TEKS) ==================== */}
        {tab === 'about' && (
          <div className="space-y-5">
            <AdminImageField
              label="Foto Utama Section Siapa Kami"
              helperText="Ganti foto kartu visual di sebelah kiri section Siapa Kami."
              value={config.about.imageUrl}
              defaultUrl="/images/about-study.jpg"
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  about: { ...config.about, imageUrl: newUrl },
                })
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Eyebrow</label>
                <input
                  value={config.about.eyebrow}
                  onChange={(e) => applyLive({ ...config, about: { ...config.about, eyebrow: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Section</label>
                <input
                  value={config.about.title}
                  onChange={(e) => applyLive({ ...config, about: { ...config.about, title: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Header Card Foto</label>
                <input
                  value={config.about.cardHeaderTitle}
                  onChange={(e) =>
                    applyLive({ ...config, about: { ...config.about, cardHeaderTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Badge Kanan Header Card Foto</label>
                <input
                  value={config.about.cardHeaderBadge}
                  onChange={(e) =>
                    applyLive({ ...config, about: { ...config.about, cardHeaderBadge: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Teks Footer Card Foto</label>
                <input
                  value={config.about.cardFooterText}
                  onChange={(e) =>
                    applyLive({ ...config, about: { ...config.about, cardFooterText: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Paragraf Siapa Kami (pisahkan dengan baris kosong)</label>
              <textarea
                rows={7}
                value={config.about.paragraphs.join('\n\n')}
                onChange={(e) =>
                  applyLive({
                    ...config,
                    about: {
                      ...config.about,
                      paragraphs: e.target.value
                        .split(/\n\s*\n/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* ==================== PROGRAM PILIHAN (FOTO & KARTU) ==================== */}
        {tab === 'programs' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Judul Pengantar Program</label>
                <input
                  value={config.programs.introTitle}
                  onChange={(e) =>
                    applyLive({ ...config, programs: { ...config.programs, introTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Daftar Program</label>
                <input
                  value={config.programs.listTitle}
                  onChange={(e) =>
                    applyLive({ ...config, programs: { ...config.programs, listTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Paragraf Pengantar (pisahkan baris kosong)</label>
                <textarea
                  rows={5}
                  value={config.programs.introParagraphs.join('\n\n')}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      programs: {
                        ...config.programs,
                        introParagraphs: e.target.value
                          .split(/\n\s*\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="space-y-5">
              {config.programs.items.map((prog, idx) => {
                const fallbackDefaults = [
                  '/images/about-study.jpg',
                  '/images/hero-study.jpg',
                  '/images/article-future.jpg',
                ];
                return (
                  <div
                    key={prog.id}
                    className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <AdminImageField
                      label={`Foto Sampul Kartu — ${prog.title}`}
                      helperText="Ganti foto sampul kartu program ini, atau klik Hapus jika ingin kartu tampil tanpa foto."
                      value={prog.image}
                      defaultUrl={fallbackDefaults[idx] || '/images/hero-study.jpg'}
                      allowEmpty
                      onCommitUrl={(newUrl) => {
                        const items = [...config.programs.items];
                        items[idx] = { ...prog, image: newUrl };
                        return commitAndFlash({
                          ...config,
                          programs: { ...config.programs, items },
                        });
                      }}
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>Judul Kartu</label>
                        <input
                          value={prog.title}
                          onChange={(e) => {
                            const items = [...config.programs.items];
                            items[idx] = { ...prog, title: e.target.value };
                            applyLive({ ...config, programs: { ...config.programs, items } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Badge</label>
                        <input
                          value={prog.badge}
                          onChange={(e) => {
                            const items = [...config.programs.items];
                            items[idx] = { ...prog, badge: e.target.value };
                            applyLive({ ...config, programs: { ...config.programs, items } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Label Tombol CTA</label>
                        <input
                          value={prog.ctaLabel}
                          onChange={(e) => {
                            const items = [...config.programs.items];
                            items[idx] = { ...prog, ctaLabel: e.target.value };
                            applyLive({ ...config, programs: { ...config.programs, items } });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelCls}>Deskripsi Program</label>
                        <textarea
                          rows={2}
                          value={prog.description}
                          onChange={(e) => {
                            const items = [...config.programs.items];
                            items[idx] = { ...prog, description: e.target.value };
                            applyLive({ ...config, programs: { ...config.programs, items } });
                          }}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TESTIMONI & FOTO AVATAR ==================== */}
        {tab === 'testimonials' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <label className={labelCls}>Judul Section Testimoni</label>
                <input
                  value={config.testimonials.title}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      testimonials: { ...config.testimonials, title: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  applyLive({
                    ...config,
                    testimonials: {
                      ...config.testimonials,
                      items: [
                        ...config.testimonials.items,
                        {
                          id: `testi-${Date.now()}`,
                          name: 'Peserta Baru',
                          age: '21 Tahun',
                          roleTag: 'Lulusan Paket C',
                          quote: 'Tulis testimoni peserta di sini.',
                          rating: 5,
                          avatarUrl: '',
                        },
                      ],
                    },
                  })
                }
                className="mt-5 inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold hover:bg-slate-200"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Testimoni
              </button>
            </div>
            {config.testimonials.items.map((item, idx) => (
              <div key={item.id} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <AdminImageField
                  label={`Foto Profil Peserta — ${item.name}`}
                  helperText="Upload foto asli peserta testimoni (opsional). Jika dikosongkan, otomatis menampilkan avatar inisial emas."
                  value={item.avatarUrl}
                  allowEmpty
                  aspect="square"
                  onCommitUrl={(newUrl) => {
                    const items = [...config.testimonials.items];
                    items[idx] = { ...item, avatarUrl: newUrl };
                    return commitAndFlash({
                      ...config,
                      testimonials: { ...config.testimonials, items },
                    });
                  }}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    value={item.name}
                    placeholder="Nama"
                    onChange={(e) => {
                      const items = [...config.testimonials.items];
                      items[idx] = { ...item, name: e.target.value };
                      applyLive({ ...config, testimonials: { ...config.testimonials, items } });
                    }}
                    className={inputCls}
                  />
                  <input
                    value={item.age}
                    placeholder="Usia"
                    onChange={(e) => {
                      const items = [...config.testimonials.items];
                      items[idx] = { ...item, age: e.target.value };
                      applyLive({ ...config, testimonials: { ...config.testimonials, items } });
                    }}
                    className={inputCls}
                  />
                  <div className="flex gap-2">
                    <input
                      value={item.roleTag}
                      placeholder="Status / Lulusan"
                      onChange={(e) => {
                        const items = [...config.testimonials.items];
                        items[idx] = { ...item, roleTag: e.target.value };
                        applyLive({ ...config, testimonials: { ...config.testimonials, items } });
                      }}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        applyLive({
                          ...config,
                          testimonials: {
                            ...config.testimonials,
                            items: config.testimonials.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      className="rounded-xl border border-red-200 px-3 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={item.quote}
                  onChange={(e) => {
                    const items = [...config.testimonials.items];
                    items[idx] = { ...item, quote: e.target.value };
                    applyLive({ ...config, testimonials: { ...config.testimonials, items } });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        )}

        {/* ==================== PEMBAYARAN QRIS ==================== */}
        {tab === 'qris' && (
          <div className="space-y-5">
            <AdminImageField
              label="Gambar Kode QRIS Resmi Insan Harapan Indonesia"
              helperText="Upload gambar kode QRIS resmi (PNG/JPG/WEBP). Otomatis tampil di section Panduan Pembayaran QRIS pada Beranda & halaman Formulir Pendaftaran (/daftar)."
              value={config.qris.qrisImageUrl}
              allowEmpty
              aspect="contain"
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  qris: { ...config.qris, qrisImageUrl: newUrl },
                })
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Eyebrow</label>
                <input
                  value={config.qris.eyebrow}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, eyebrow: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Section Pembayaran QRIS</label>
                <input
                  value={config.qris.title}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, title: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Subjudul Panduan</label>
                <textarea
                  rows={2}
                  value={config.qris.subtitle}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, subtitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Nama Merchant Resmi (sesuai QRIS)</label>
                <input
                  value={config.qris.merchantName}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, merchantName: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Nomor NMID QRIS</label>
                <input
                  value={config.qris.nmid}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, nmid: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Info Nominal Pembayaran</label>
                <input
                  value={config.qris.amountLabel}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, amountLabel: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Tombol Upload Bukti</label>
                <input
                  value={config.qris.ctaUploadLabel}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      qris: { ...config.qris, ctaUploadLabel: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Langkah-langkah Pembayaran QRIS (1 baris per langkah)</label>
                <textarea
                  rows={6}
                  value={config.qris.steps.join('\n')}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      qris: {
                        ...config.qris,
                        steps: e.target.value.split('\n').filter(Boolean),
                      },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Aplikasi Didukung (pisahkan dengan koma)</label>
                <input
                  value={config.qris.supportedApps.join(', ')}
                  onChange={(e) =>
                    applyLive({
                      ...config,
                      qris: {
                        ...config.qris,
                        supportedApps: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Catatan Keamanan Pembayaran</label>
                <textarea
                  rows={2}
                  value={config.qris.note}
                  onChange={(e) =>
                    applyLive({ ...config, qris: { ...config.qris, note: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== PERSYARATAN ==================== */}
        {tab === 'requirements' && (
          <div className="space-y-5">
            <div>
              <label className={labelCls}>Judul Section Persyaratan</label>
              <input
                value={config.requirements.title}
                onChange={(e) =>
                  applyLive({ ...config, requirements: { ...config.requirements, title: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            {config.requirements.groups.map((grp, idx) => (
              <div key={grp.id} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Label Tab</label>
                    <input
                      value={grp.tabLabel}
                      onChange={(e) => {
                        const groups = [...config.requirements.groups];
                        groups[idx] = { ...grp, tabLabel: e.target.value };
                        applyLive({ ...config, requirements: { ...config.requirements, groups } });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Judul Tab</label>
                    <input
                      value={grp.title}
                      onChange={(e) => {
                        const groups = [...config.requirements.groups];
                        groups[idx] = { ...grp, title: e.target.value };
                        applyLive({ ...config, requirements: { ...config.requirements, groups } });
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Daftar Syarat (1 baris per syarat)</label>
                  <textarea
                    rows={3}
                    value={grp.items.join('\n')}
                    onChange={(e) => {
                      const groups = [...config.requirements.groups];
                      groups[idx] = {
                        ...grp,
                        items: e.target.value.split('\n').filter(Boolean),
                      };
                      applyLive({ ...config, requirements: { ...config.requirements, groups } });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ==================== FASILITAS ==================== */}
        {tab === 'facilities' && (
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Judul Section Fasilitas</label>
              <input
                value={config.facilities.title}
                onChange={(e) =>
                  applyLive({ ...config, facilities: { ...config.facilities, title: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            {config.facilities.items.map((fac, idx) => (
              <div key={fac.id} className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <input
                  value={fac.title}
                  onChange={(e) => {
                    const items = [...config.facilities.items];
                    items[idx] = { ...fac, title: e.target.value };
                    applyLive({ ...config, facilities: { ...config.facilities, items } });
                  }}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  value={fac.description}
                  onChange={(e) => {
                    const items = [...config.facilities.items];
                    items[idx] = { ...fac, description: e.target.value };
                    applyLive({ ...config, facilities: { ...config.facilities, items } });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        )}

        {/* ==================== BIAYA & PROMO ==================== */}
        {tab === 'pricing' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Judul Section Biaya</label>
              <input
                value={config.pricing.title}
                onChange={(e) => applyLive({ ...config, pricing: { ...config.pricing, title: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Badge Promo</label>
              <input
                value={config.pricing.badgeText}
                onChange={(e) => applyLive({ ...config, pricing: { ...config.pricing, badgeText: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Headline Promo / Diskon</label>
              <input
                value={config.pricing.promoHeadline}
                onChange={(e) =>
                  applyLive({ ...config, pricing: { ...config.pricing, promoHeadline: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Harga Normal (Coret)</label>
              <input
                value={config.pricing.normalPrice}
                onChange={(e) => applyLive({ ...config, pricing: { ...config.pricing, normalPrice: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Harga Promo</label>
              <input
                value={config.pricing.promoPrice}
                onChange={(e) => applyLive({ ...config, pricing: { ...config.pricing, promoPrice: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Label Tombol CTA</label>
              <input
                value={config.pricing.ctaButtonLabel}
                onChange={(e) =>
                  applyLive({ ...config, pricing: { ...config.pricing, ctaButtonLabel: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Catatan Kaki</label>
              <input
                value={config.pricing.footnote}
                onChange={(e) => applyLive({ ...config, pricing: { ...config.pricing, footnote: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Daftar Benefit Termasuk (1 baris per item)</label>
              <textarea
                rows={4}
                value={config.pricing.includedItems.join('\n')}
                onChange={(e) =>
                  applyLive({
                    ...config,
                    pricing: {
                      ...config.pricing,
                      includedItems: e.target.value.split('\n').filter(Boolean),
                    },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* ==================== FAQ ==================== */}
        {tab === 'faq' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={labelCls}>Daftar Pertanyaan &amp; Jawaban FAQ</span>
              <button
                type="button"
                onClick={() =>
                  applyLive({
                    ...config,
                    faq: {
                      ...config.faq,
                      items: [
                        ...config.faq.items,
                        { id: `faq-${Date.now()}`, question: 'Pertanyaan baru?', answer: 'Jawaban lengkap di sini.' },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold hover:bg-slate-200"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah FAQ
              </button>
            </div>
            {config.faq.items.map((item, idx) => (
              <div key={item.id} className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex gap-2">
                  <input
                    value={item.question}
                    onChange={(e) => {
                      const items = [...config.faq.items];
                      items[idx] = { ...item, question: e.target.value };
                      applyLive({ ...config, faq: { ...config.faq, items } });
                    }}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      applyLive({
                        ...config,
                        faq: { ...config.faq, items: config.faq.items.filter((_, i) => i !== idx) },
                      })
                    }
                    className="rounded-xl border border-red-200 px-3 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={item.answer}
                  onChange={(e) => {
                    const items = [...config.faq.items];
                    items[idx] = { ...item, answer: e.target.value };
                    applyLive({ ...config, faq: { ...config.faq, items } });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        )}

        {/* ==================== LEGAL ==================== */}
        {tab === 'legal' && (
          <div className="space-y-6">
            <div>
              <label className={labelCls}>Judul Halaman Kebijakan Privacy</label>
              <input
                value={config.legal.privacyTitle}
                onChange={(e) => applyLive({ ...config, legal: { ...config.legal, privacyTitle: e.target.value } })}
                className={inputCls}
              />
              <label className={`${labelCls} mt-3`}>Konten HTML Kebijakan Privacy</label>
              <textarea
                rows={7}
                value={config.legal.privacyHtml}
                onChange={(e) => applyLive({ ...config, legal: { ...config.legal, privacyHtml: e.target.value } })}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
            <div className="border-t pt-5">
              <label className={labelCls}>Judul Halaman Terms &amp; Condition</label>
              <input
                value={config.legal.termsTitle}
                onChange={(e) => applyLive({ ...config, legal: { ...config.legal, termsTitle: e.target.value } })}
                className={inputCls}
              />
              <label className={`${labelCls} mt-3`}>Konten HTML Terms &amp; Condition</label>
              <textarea
                rows={7}
                value={config.legal.termsHtml}
                onChange={(e) => applyLive({ ...config, legal: { ...config.legal, termsHtml: e.target.value } })}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
          </div>
        )}

        {/* ==================== FOOTER ==================== */}
        {tab === 'footer' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>Deskripsi Singkat Footer</label>
              <textarea
                rows={2}
                value={config.footer.shortDescription}
                onChange={(e) =>
                  applyLive({ ...config, footer: { ...config.footer, shortDescription: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Judul Banner CTA Footer</label>
              <input
                value={config.footer.topBannerTitle}
                onChange={(e) =>
                  applyLive({ ...config, footer: { ...config.footer, topBannerTitle: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Alamat</label>
              <input
                value={config.footer.address}
                onChange={(e) => applyLive({ ...config, footer: { ...config.footer, address: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Nomor Telepon / WhatsApp</label>
              <input
                value={config.footer.phoneDisplay}
                onChange={(e) =>
                  applyLive({
                    ...config,
                    footer: {
                      ...config.footer,
                      phoneDisplay: e.target.value,
                      whatsappNumber: e.target.value,
                    },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Email Kontak</label>
              <input
                value={config.footer.email}
                onChange={(e) => applyLive({ ...config, footer: { ...config.footer, email: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Teks Copyright</label>
              <input
                value={config.footer.copyrightText}
                onChange={(e) =>
                  applyLive({ ...config, footer: { ...config.footer, copyrightText: e.target.value } })
                }
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* ==================== SEO & GAMBAR SHARE ==================== */}
        {tab === 'seo' && (
          <div className="space-y-5">
            <AdminImageField
              label="Gambar Share Sosial Media & WhatsApp (OpenGraph)"
              helperText="Gambar preview saat link website dibagikan di WhatsApp, Facebook, atau Twitter/X."
              value={config.seo.ogImage}
              defaultUrl="/images/hero-study.jpg"
              onCommitUrl={(newUrl) =>
                commitAndFlash({
                  ...config,
                  seo: { ...config.seo, ogImage: newUrl },
                })
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls}>SEO Meta Title</label>
                <input
                  value={config.seo.metaTitle}
                  onChange={(e) => applyLive({ ...config, seo: { ...config.seo, metaTitle: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>SEO Meta Description</label>
                <textarea
                  rows={3}
                  value={config.seo.metaDescription}
                  onChange={(e) =>
                    applyLive({ ...config, seo: { ...config.seo, metaDescription: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Google Analytics 4 ID (G-XXXXXXXX)</label>
                <input
                  value={config.seo.ga4Id}
                  onChange={(e) => applyLive({ ...config, seo: { ...config.seo, ga4Id: e.target.value } })}
                  placeholder="G-XXXXXXXXXX"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Meta Pixel ID</label>
                <input
                  value={config.seo.metaPixelId}
                  onChange={(e) =>
                    applyLive({ ...config, seo: { ...config.seo, metaPixelId: e.target.value } })
                  }
                  placeholder="123456789012345"
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
