'use client';

import React, { useState } from 'react';
import { Check, Loader2, Plus, QrCode, Save, Trash2, Upload } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import type { SiteConfig } from '@/types/site';

type SectionEditorTab =
  | 'header'
  | 'hero'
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
  const { config, media, setLiveConfig, updateConfig, uploadFile, resolveAssetUrl } = useSite();
  const [tab, setTab] = useState<SectionEditorTab>('qris');
  const [saved, setSaved] = useState(false);
  const [uploadingQris, setUploadingQris] = useState(false);

  // Instant 0ms live update to side-by-side preview on every keystroke!
  const applyLive = (next: SiteConfig) => {
    setLiveConfig(next);
  };

  const handleSave = async () => {
    await updateConfig(config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleUploadQrisImage = async (file: File | undefined) => {
    if (!file) return;
    setUploadingQris(true);
    try {
      const uploaded = await uploadFile(file, 'media');
      const next: SiteConfig = {
        ...config,
        qris: {
          ...config.qris,
          qrisImageUrl: uploaded.url,
        },
      };
      await updateConfig(next);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setUploadingQris(false);
    }
  };

  const tabs: { id: SectionEditorTab; label: string }[] = [
    { id: 'qris', label: 'Pembayaran QRIS' },
    { id: 'header', label: 'Header & Menu' },
    { id: 'hero', label: 'Hero' },
    { id: 'about', label: 'Siapa Kami' },
    { id: 'programs', label: 'Program Pilihan' },
    { id: 'requirements', label: 'Persyaratan' },
    { id: 'facilities', label: 'Fasilitas' },
    { id: 'testimonials', label: 'Testimoni' },
    { id: 'pricing', label: 'Biaya & Promo' },
    { id: 'faq', label: 'FAQ' },
    { id: 'legal', label: 'Privacy & Terms' },
    { id: 'footer', label: 'Footer & Kontak' },
    { id: 'seo', label: 'SEO & Pixel' },
  ];

  const inputCls =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#C9A24D] focus:outline-none';
  const labelCls = 'mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600';

  const qrisImgSrc = config.qris.qrisImageUrl ? resolveAssetUrl(config.qris.qrisImageUrl) : '';

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-lg font-bold text-slate-900 sm:text-xl">
            Editor Teks, Header &amp; Panduan QRIS
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Setiap ketikan langsung tampil real-time di <strong>Live Preview</strong> sebelah kanan. Klik Simpan untuk menyimpan permanen.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
        >
          {saved ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
          {saved ? 'Tersimpan Permanen!' : 'Simpan Perubahan'}
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.id === 'qris' ? '★ ' : ''}
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {tab === 'qris' && (
          <div className="space-y-5">
            {/* Upload QRIS Image Card */}
            <div className="rounded-2xl border-2 border-dashed border-[#C9A24D]/60 bg-[#FAF9F6] p-5">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                  {qrisImgSrc ? (
                    <img
                      src={qrisImgSrc}
                      alt="Preview QRIS"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-slate-400">
                      <QrCode className="mx-auto h-10 w-10" />
                      <span className="mt-1 block text-[10px] font-bold">Belum Ada QRIS</span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Gambar Kode QRIS Resmi Insan Harapan Indonesia
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Unggah gambar QRIS (PNG/JPG/WEBP). Gambar akan otomatis muncul di section <strong>Panduan Pembayaran QRIS</strong> di Landing Page dan halaman <strong>/daftar</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]">
                      {uploadingQris ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      {uploadingQris
                        ? 'Mengunggah QRIS...'
                        : qrisImgSrc
                          ? 'Ganti Gambar QRIS'
                          : 'Upload Gambar QRIS'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handleUploadQrisImage(e.target.files?.[0])}
                      />
                    </label>

                    {qrisImgSrc ? (
                      <button
                        type="button"
                        onClick={() =>
                          applyLive({
                            ...config,
                            qris: { ...config.qris, qrisImageUrl: '' },
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus QRIS
                      </button>
                    ) : null}
                  </div>

                  {media.length > 0 ? (
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-slate-500">
                        Atau Pilih Gambar QRIS dari Galeri Media:
                      </label>
                      <select
                        value={config.qris.qrisImageUrl}
                        onChange={(e) =>
                          applyLive({
                            ...config,
                            qris: { ...config.qris, qrisImageUrl: e.target.value },
                          })
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                      >
                        <option value="">-- Belum memilih gambar --</option>
                        {media.map((m) => (
                          <option key={m.id} value={m.url}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            {/* QRIS Text Details */}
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

        {tab === 'header' && (
          <div className="space-y-4">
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

        {tab === 'hero' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            <div>
              <label className={labelCls}>Nomor WhatsApp Konsultasi</label>
              <input
                value={config.hero.whatsappNumber}
                onChange={(e) => applyLive({ ...config, hero: { ...config.hero, whatsappNumber: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Judul Kartu Kaca Hero</label>
              <input
                value={config.hero.heroCardTitle}
                onChange={(e) => applyLive({ ...config, hero: { ...config.hero, heroCardTitle: e.target.value } })}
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
        )}

        {tab === 'about' && (
          <div className="space-y-4">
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
                <label className={labelCls}>Judul Header Card Visual</label>
                <input
                  value={config.about.cardHeaderTitle}
                  onChange={(e) =>
                    applyLive({ ...config, about: { ...config.about, cardHeaderTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Teks Footer Card Visual</label>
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

            <div className="space-y-4">
              {config.programs.items.map((prog, idx) => (
                <div key={prog.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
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
              ))}
            </div>
          </div>
        )}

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

        {tab === 'seo' && (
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
        )}
      </div>
    </div>
  );
}
