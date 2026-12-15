'use client';

import React, { useState } from 'react';
import { Check, Plus, Save, Trash2 } from 'lucide-react';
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
  | 'faq'
  | 'legal'
  | 'footer'
  | 'seo';

export function ContentEditorTab() {
  const { config, updateConfig } = useSite();
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [tab, setTab] = useState<SectionEditorTab>('header');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await updateConfig(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const tabs: { id: SectionEditorTab; label: string }[] = [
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

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-xl font-bold text-slate-900">
            Editor Teks &amp; Konten Seluruh Elemen
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Ubah judul header, menu navigasi, headline, deskripsi program, persyaratan, testimoni, harga, FAQ, halaman legal, hingga footer.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
        >
          {saved ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
          {saved ? 'Semua Konten Tersimpan!' : 'Simpan Perubahan Konten'}
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#0B1F3A] text-[#F3DC9B]'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {tab === 'header' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Judul Header / Brand Title</label>
                <input
                  value={draft.header.brandTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, brandTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Sub-judul Header</label>
                <input
                  value={draft.header.brandSubtitle}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, brandSubtitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Tombol Portal Siswa</label>
                <input
                  value={draft.header.portalButtonLabel}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      header: { ...draft.header, portalButtonLabel: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Label Tombol CTA Navbar</label>
                <input
                  value={draft.header.ctaButtonLabel}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      header: { ...draft.header, ctaButtonLabel: e.target.value },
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
                    setDraft({
                      ...draft,
                      header: {
                        ...draft.header,
                        navItems: [
                          ...draft.header.navItems,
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
                {draft.header.navItems.map((item, idx) => (
                  <div key={item.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <input
                      value={item.label}
                      onChange={(e) => {
                        const navItems = [...draft.header.navItems];
                        navItems[idx] = { ...item, label: e.target.value };
                        setDraft({ ...draft, header: { ...draft.header, navItems } });
                      }}
                      placeholder="Label menu"
                      className={`${inputCls} sm:col-span-5`}
                    />
                    <input
                      value={item.href}
                      onChange={(e) => {
                        const navItems = [...draft.header.navItems];
                        navItems[idx] = { ...item, href: e.target.value };
                        setDraft({ ...draft, header: { ...draft.header, navItems } });
                      }}
                      placeholder="URL tujuan (misal: /#program)"
                      className={`${inputCls} sm:col-span-6`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          header: {
                            ...draft.header,
                            navItems: draft.header.navItems.filter((_, i) => i !== idx),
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
                value={draft.hero.eyebrow}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, eyebrow: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Brand Line</label>
              <input
                value={draft.hero.brandLine}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, brandLine: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Trust Badge</label>
              <input
                value={draft.hero.trustBadge}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, trustBadge: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Headline Utama (H1)</label>
              <input
                value={draft.hero.headline}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, headline: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Sub-headline</label>
              <textarea
                rows={3}
                value={draft.hero.subheadline}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subheadline: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Label CTA Utama (WhatsApp)</label>
              <input
                value={draft.hero.primaryCtaLabel}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, primaryCtaLabel: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Label CTA Sekunder</label>
              <input
                value={draft.hero.secondaryCtaLabel}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, secondaryCtaLabel: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Nomor WhatsApp Konsultasi</label>
              <input
                value={draft.hero.whatsappNumber}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, whatsappNumber: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Judul Kartu Kaca Hero</label>
              <input
                value={draft.hero.heroCardTitle}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, heroCardTitle: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Template Pesan Otomatis WhatsApp</label>
              <textarea
                rows={2}
                value={draft.hero.whatsappMessage}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, whatsappMessage: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>4 Poin Trust Bar (1 baris per poin)</label>
              <textarea
                rows={4}
                value={draft.hero.trustIndicators.join('\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    hero: {
                      ...draft.hero,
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
                  value={draft.about.eyebrow}
                  onChange={(e) => setDraft({ ...draft, about: { ...draft.about, eyebrow: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Section</label>
                <input
                  value={draft.about.title}
                  onChange={(e) => setDraft({ ...draft, about: { ...draft.about, title: e.target.value } })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Header Card Visual</label>
                <input
                  value={draft.about.cardHeaderTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, about: { ...draft.about, cardHeaderTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Teks Footer Card Visual</label>
                <input
                  value={draft.about.cardFooterText}
                  onChange={(e) =>
                    setDraft({ ...draft, about: { ...draft.about, cardFooterText: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Paragraf Siapa Kami (pisahkan dengan baris kosong)</label>
              <textarea
                rows={7}
                value={draft.about.paragraphs.join('\n\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    about: {
                      ...draft.about,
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
                  value={draft.programs.introTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, programs: { ...draft.programs, introTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Judul Daftar Program</label>
                <input
                  value={draft.programs.listTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, programs: { ...draft.programs, listTitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Paragraf Pengantar (pisahkan baris kosong)</label>
                <textarea
                  rows={5}
                  value={draft.programs.introParagraphs.join('\n\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      programs: {
                        ...draft.programs,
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
              {draft.programs.items.map((prog, idx) => (
                <div key={prog.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Judul Kartu</label>
                      <input
                        value={prog.title}
                        onChange={(e) => {
                          const items = [...draft.programs.items];
                          items[idx] = { ...prog, title: e.target.value };
                          setDraft({ ...draft, programs: { ...draft.programs, items } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Badge</label>
                      <input
                        value={prog.badge}
                        onChange={(e) => {
                          const items = [...draft.programs.items];
                          items[idx] = { ...prog, badge: e.target.value };
                          setDraft({ ...draft, programs: { ...draft.programs, items } });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Label Tombol CTA</label>
                      <input
                        value={prog.ctaLabel}
                        onChange={(e) => {
                          const items = [...draft.programs.items];
                          items[idx] = { ...prog, ctaLabel: e.target.value };
                          setDraft({ ...draft, programs: { ...draft.programs, items } });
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
                          const items = [...draft.programs.items];
                          items[idx] = { ...prog, description: e.target.value };
                          setDraft({ ...draft, programs: { ...draft.programs, items } });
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
                value={draft.requirements.title}
                onChange={(e) =>
                  setDraft({ ...draft, requirements: { ...draft.requirements, title: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            {draft.requirements.groups.map((grp, idx) => (
              <div key={grp.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Label Tab</label>
                    <input
                      value={grp.tabLabel}
                      onChange={(e) => {
                        const groups = [...draft.requirements.groups];
                        groups[idx] = { ...grp, tabLabel: e.target.value };
                        setDraft({ ...draft, requirements: { ...draft.requirements, groups } });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Judul Tab</label>
                    <input
                      value={grp.title}
                      onChange={(e) => {
                        const groups = [...draft.requirements.groups];
                        groups[idx] = { ...grp, title: e.target.value };
                        setDraft({ ...draft, requirements: { ...draft.requirements, groups } });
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
                      const groups = [...draft.requirements.groups];
                      groups[idx] = {
                        ...grp,
                        items: e.target.value.split('\n').filter(Boolean),
                      };
                      setDraft({ ...draft, requirements: { ...draft.requirements, groups } });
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
                value={draft.facilities.title}
                onChange={(e) =>
                  setDraft({ ...draft, facilities: { ...draft.facilities, title: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            {draft.facilities.items.map((fac, idx) => (
              <div key={fac.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <input
                  value={fac.title}
                  onChange={(e) => {
                    const items = [...draft.facilities.items];
                    items[idx] = { ...fac, title: e.target.value };
                    setDraft({ ...draft, facilities: { ...draft.facilities, items } });
                  }}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  value={fac.description}
                  onChange={(e) => {
                    const items = [...draft.facilities.items];
                    items[idx] = { ...fac, description: e.target.value };
                    setDraft({ ...draft, facilities: { ...draft.facilities, items } });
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
                  value={draft.testimonials.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      testimonials: { ...draft.testimonials, title: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    testimonials: {
                      ...draft.testimonials,
                      items: [
                        ...draft.testimonials.items,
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
            {draft.testimonials.items.map((item, idx) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    value={item.name}
                    placeholder="Nama"
                    onChange={(e) => {
                      const items = [...draft.testimonials.items];
                      items[idx] = { ...item, name: e.target.value };
                      setDraft({ ...draft, testimonials: { ...draft.testimonials, items } });
                    }}
                    className={inputCls}
                  />
                  <input
                    value={item.age}
                    placeholder="Usia"
                    onChange={(e) => {
                      const items = [...draft.testimonials.items];
                      items[idx] = { ...item, age: e.target.value };
                      setDraft({ ...draft, testimonials: { ...draft.testimonials, items } });
                    }}
                    className={inputCls}
                  />
                  <div className="flex gap-2">
                    <input
                      value={item.roleTag}
                      placeholder="Status / Lulusan"
                      onChange={(e) => {
                        const items = [...draft.testimonials.items];
                        items[idx] = { ...item, roleTag: e.target.value };
                        setDraft({ ...draft, testimonials: { ...draft.testimonials, items } });
                      }}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          testimonials: {
                            ...draft.testimonials,
                            items: draft.testimonials.items.filter((_, i) => i !== idx),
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
                    const items = [...draft.testimonials.items];
                    items[idx] = { ...item, quote: e.target.value };
                    setDraft({ ...draft, testimonials: { ...draft.testimonials, items } });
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
                value={draft.pricing.title}
                onChange={(e) => setDraft({ ...draft, pricing: { ...draft.pricing, title: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Badge Promo</label>
              <input
                value={draft.pricing.badgeText}
                onChange={(e) => setDraft({ ...draft, pricing: { ...draft.pricing, badgeText: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Headline Promo / Diskon</label>
              <input
                value={draft.pricing.promoHeadline}
                onChange={(e) =>
                  setDraft({ ...draft, pricing: { ...draft.pricing, promoHeadline: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Harga Normal (Coret)</label>
              <input
                value={draft.pricing.normalPrice}
                onChange={(e) => setDraft({ ...draft, pricing: { ...draft.pricing, normalPrice: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Harga Promo</label>
              <input
                value={draft.pricing.promoPrice}
                onChange={(e) => setDraft({ ...draft, pricing: { ...draft.pricing, promoPrice: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Label Tombol CTA</label>
              <input
                value={draft.pricing.ctaButtonLabel}
                onChange={(e) =>
                  setDraft({ ...draft, pricing: { ...draft.pricing, ctaButtonLabel: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Catatan Kaki</label>
              <input
                value={draft.pricing.footnote}
                onChange={(e) => setDraft({ ...draft, pricing: { ...draft.pricing, footnote: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Daftar Benefit Termasuk (1 baris per item)</label>
              <textarea
                rows={4}
                value={draft.pricing.includedItems.join('\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    pricing: {
                      ...draft.pricing,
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
                  setDraft({
                    ...draft,
                    faq: {
                      ...draft.faq,
                      items: [
                        ...draft.faq.items,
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
            {draft.faq.items.map((item, idx) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <div className="flex gap-2">
                  <input
                    value={item.question}
                    onChange={(e) => {
                      const items = [...draft.faq.items];
                      items[idx] = { ...item, question: e.target.value };
                      setDraft({ ...draft, faq: { ...draft.faq, items } });
                    }}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        faq: { ...draft.faq, items: draft.faq.items.filter((_, i) => i !== idx) },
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
                    const items = [...draft.faq.items];
                    items[idx] = { ...item, answer: e.target.value };
                    setDraft({ ...draft, faq: { ...draft.faq, items } });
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
                value={draft.legal.privacyTitle}
                onChange={(e) => setDraft({ ...draft, legal: { ...draft.legal, privacyTitle: e.target.value } })}
                className={inputCls}
              />
              <label className={`${labelCls} mt-3`}>Konten HTML Kebijakan Privacy</label>
              <textarea
                rows={7}
                value={draft.legal.privacyHtml}
                onChange={(e) => setDraft({ ...draft, legal: { ...draft.legal, privacyHtml: e.target.value } })}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
            <div className="border-t pt-5">
              <label className={labelCls}>Judul Halaman Terms &amp; Condition</label>
              <input
                value={draft.legal.termsTitle}
                onChange={(e) => setDraft({ ...draft, legal: { ...draft.legal, termsTitle: e.target.value } })}
                className={inputCls}
              />
              <label className={`${labelCls} mt-3`}>Konten HTML Terms &amp; Condition</label>
              <textarea
                rows={7}
                value={draft.legal.termsHtml}
                onChange={(e) => setDraft({ ...draft, legal: { ...draft.legal, termsHtml: e.target.value } })}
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
                value={draft.footer.shortDescription}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, shortDescription: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Judul Banner CTA Footer</label>
              <input
                value={draft.footer.topBannerTitle}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, topBannerTitle: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Alamat</label>
              <input
                value={draft.footer.address}
                onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, address: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Nomor Telepon / WhatsApp</label>
              <input
                value={draft.footer.phoneDisplay}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    footer: {
                      ...draft.footer,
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
                value={draft.footer.email}
                onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, email: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Teks Copyright</label>
              <input
                value={draft.footer.copyrightText}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, copyrightText: e.target.value } })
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
                value={draft.seo.metaTitle}
                onChange={(e) => setDraft({ ...draft, seo: { ...draft.seo, metaTitle: e.target.value } })}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>SEO Meta Description</label>
              <textarea
                rows={3}
                value={draft.seo.metaDescription}
                onChange={(e) =>
                  setDraft({ ...draft, seo: { ...draft.seo, metaDescription: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Google Analytics 4 ID (G-XXXXXXXX)</label>
              <input
                value={draft.seo.ga4Id}
                onChange={(e) => setDraft({ ...draft, seo: { ...draft.seo, ga4Id: e.target.value } })}
                placeholder="G-XXXXXXXXXX"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Meta Pixel ID</label>
              <input
                value={draft.seo.metaPixelId}
                onChange={(e) =>
                  setDraft({ ...draft, seo: { ...draft.seo, metaPixelId: e.target.value } })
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
