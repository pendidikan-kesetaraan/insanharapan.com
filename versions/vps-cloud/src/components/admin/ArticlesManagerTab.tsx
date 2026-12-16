'use client';

import React, { useState } from 'react';
import {
  Bold,
  Check,
  Edit3,
  Heading2,
  Image as ImageIcon,
  Italic,
  List,
  Plus,
  Quote,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { sanitizeHtml, slugify } from '@/lib/sanitize';
import type { Article } from '@/types/site';

export function ArticlesManagerTab() {
  const { articles, media, saveArticle, deleteArticle, uploadFile, resolveAssetUrl } = useSite();
  const [editing, setEditing] = useState<Article | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const startNewArticle = () => {
    setPreviewMode(false);
    setEditing({
      id: `art_${Date.now()}`,
      title: '',
      slug: '',
      category: 'Panduan Program',
      excerpt: '',
      contentHtml: '<p>Tulis isi artikel pendidikan kesetaraan secara detail di sini...</p>',
      coverImage: '/images/article-future.jpg',
      coverAlt: 'Insan Harapan Indonesia',
      author: 'Tim Akademik Insan Harapan',
      status: 'published',
      publishedAt: new Date().toISOString().slice(0, 10),
      metaTitle: '',
      metaDescription: '',
    });
  };

  const insertHtmlSnippet = (snippet: string) => {
    if (!editing) return;
    setEditing({ ...editing, contentHtml: `${editing.contentHtml}\n${snippet}` });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const finalArticle: Article = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.title),
      metaTitle: editing.metaTitle.trim() || editing.title,
      metaDescription: editing.metaDescription.trim() || editing.excerpt,
    };
    await saveArticle(finalArticle);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
    setEditing(null);
  };

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <h2 className="font-luxury-display text-xl font-bold text-slate-900">
            {articles.some((a) => a.id === editing.id) ? 'Edit Artikel' : 'Buat Artikel Baru'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              {previewMode ? 'Mode Editor' : 'Preview Artikel'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              <X className="h-4 w-4" /> Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-5 py-2 text-xs font-bold text-[#F3DC9B]"
            >
              <Save className="h-4 w-4" /> Simpan Artikel
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Judul Artikel *
            </label>
            <input
              required
              value={editing.title}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  title: e.target.value,
                  slug: slugify(e.target.value),
                })
              }
              placeholder="Contoh: Cara Mendapatkan Ijazah Paket C Resmi Secara Online"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Slug URL SEO
            </label>
            <input
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Kategori
            </label>
            <input
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Penulis
            </label>
            <input
              value={editing.author}
              onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Status
              </label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as 'published' | 'draft' })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Tanggal Terbit
              </label>
              <input
                type="date"
                value={editing.publishedAt}
                onChange={(e) => setEditing({ ...editing, publishedAt: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Gambar Sampul Artikel
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={editing.coverImage}
                onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
              >
                {media.map((m) => (
                  <option key={m.id} value={m.url}>
                    {m.name}
                  </option>
                ))}
              </select>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-200">
                <ImageIcon className="h-4 w-4" /> Upload Cover Baru
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const up = await uploadFile(f, 'media');
                    setEditing({ ...editing, coverImage: up.url });
                  }}
                />
              </label>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Ringkasan Singkat (Excerpt)
            </label>
            <textarea
              rows={2}
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase text-slate-600">
                Isi Artikel Detail (Rich Formatting)
              </label>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => insertHtmlSnippet('<h2>Sub-judul Bagian</h2>')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100"
                >
                  <Heading2 className="h-3.5 w-3.5" /> H2
                </button>
                <button
                  type="button"
                  onClick={() => insertHtmlSnippet('<p><strong>Teks tebal penting</strong></p>')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100"
                >
                  <Bold className="h-3.5 w-3.5" /> Bold
                </button>
                <button
                  type="button"
                  onClick={() => insertHtmlSnippet('<p><em>Teks miring</em></p>')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100"
                >
                  <Italic className="h-3.5 w-3.5" /> Italic
                </button>
                <button
                  type="button"
                  onClick={() => insertHtmlSnippet('<ul>\n  <li>Poin pertama</li>\n  <li>Poin kedua</li>\n</ul>')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100"
                >
                  <List className="h-3.5 w-3.5" /> List
                </button>
                <button
                  type="button"
                  onClick={() => insertHtmlSnippet('<blockquote>Kutipan penting pendidikan kesetaraan.</blockquote>')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100"
                >
                  <Quote className="h-3.5 w-3.5" /> Quote
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#C9A24D] bg-[#FAF6EC] px-2.5 py-1 text-[11px] font-bold text-[#0B1F3A] hover:bg-[#F3DC9B]/40">
                  <ImageIcon className="h-3.5 w-3.5" /> Sisipkan Foto
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const up = await uploadFile(f, 'media');
                      insertHtmlSnippet(`<img src="${up.url}" alt="${f.name.replace(/\.[^.]+$/, '')}" />`);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            </div>

            {previewMode ? (
              <div
                className="ihi-prose min-h-[220px] rounded-xl border border-slate-200 bg-[#FAF9F6] p-5"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(editing.contentHtml) }}
              />
            ) : (
              <textarea
                rows={10}
                value={editing.contentHtml}
                onChange={(e) => setEditing({ ...editing, contentHtml: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-xs"
              />
            )}
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="font-luxury-display text-xl font-bold text-slate-900">
            Manajemen Artikel &amp; Blog Edukasi
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Tambah, edit, atau publikasikan artikel secara detail untuk memperkuat SEO dan edukasi calon peserta.
          </p>
        </div>
        <button
          type="button"
          onClick={startNewArticle}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
        >
          <Plus className="h-4 w-4" /> Tulis Artikel Baru
        </button>
      </div>

      {savedToast ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
          <Check className="h-4 w-4" /> Artikel berhasil disimpan!
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => (
          <div
            key={art.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <img
              src={resolveAssetUrl(art.coverImage || '/images/article-future.jpg')}
              alt={art.title}
              className="h-40 w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between text-[11px]">
                <span className="rounded-full bg-[#F6F0E1] px-2.5 py-0.5 font-bold text-[#9C7624]">
                  {art.category}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-bold ${
                    art.status === 'published'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {art.status}
                </span>
              </div>
              <h3 className="font-luxury-display mt-2.5 text-base font-bold text-slate-900">
                {art.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-slate-500">{art.excerpt}</p>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewMode(false);
                    setEditing(art);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 text-xs font-bold text-slate-800 hover:bg-slate-200"
                >
                  <Edit3 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Hapus artikel "${art.title}"?`)) {
                      void deleteArticle(art.id);
                    }
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
