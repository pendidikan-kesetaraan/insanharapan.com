import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  DEFAULT_ARTICLES,
  DEFAULT_MEDIA_ASSETS,
  DEFAULT_SITE_CONFIG,
} from '@/data/defaultConfig';
import type {
  Article,
  MediaAsset,
  PersistenceAdapter,
  SiteConfig,
  StudentRegistration,
  UploadedFileRef,
} from '@/types/site';

const STORAGE_KEYS = {
  config: 'ihi_site_config_v1',
  articles: 'ihi_articles_v1',
  registrations: 'ihi_registrations_v1',
  media: 'ihi_media_v1',
  adminSession: 'ihi_admin_session_v1',
};

const IDB_NAME = 'ihi_files_db_v1';
const IDB_STORE = 'files';

let supabaseInstance: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
  if (typeof window === 'undefined') return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!supabaseInstance) {
    supabaseInstance = createClient(url, key);
  }
  return supabaseInstance;
}

function openFileDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBlobToIdb(id: string, dataUrl: string, mimeType: string, name: string): Promise<void> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return;
  try {
    const db = await openFileDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({ id, dataUrl, mimeType, name });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // fallback silently
  }
}

async function getBlobFromIdb(id: string): Promise<string | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return null;
  try {
    const db = await openFileDb();
    return await new Promise<string | null>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve(req.result?.dataUrl || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function deleteBlobFromIdb(id: string): Promise<void> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return;
  try {
    const db = await openFileDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota guard
  }
}

function mergeConfig(partial?: Partial<SiteConfig> | null): SiteConfig {
  if (!partial) return DEFAULT_SITE_CONFIG;
  const mergedQris = { ...DEFAULT_SITE_CONFIG.qris, ...(partial.qris || {}) };
  if (mergedQris.nmid === 'ID1026000000000 (Atur di Dashboard Admin)') {
    mergedQris.nmid = DEFAULT_SITE_CONFIG.qris.nmid;
  }
  return {
    ...DEFAULT_SITE_CONFIG,
    ...partial,
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...(partial.theme || {}) },
    fonts: { ...DEFAULT_SITE_CONFIG.fonts, ...(partial.fonts || {}) },
    header: { ...DEFAULT_SITE_CONFIG.header, ...(partial.header || {}) },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(partial.hero || {}) },
    about: { ...DEFAULT_SITE_CONFIG.about, ...(partial.about || {}) },
    programs: { ...DEFAULT_SITE_CONFIG.programs, ...(partial.programs || {}) },
    requirements: { ...DEFAULT_SITE_CONFIG.requirements, ...(partial.requirements || {}) },
    facilities: { ...DEFAULT_SITE_CONFIG.facilities, ...(partial.facilities || {}) },
    testimonials: { ...DEFAULT_SITE_CONFIG.testimonials, ...(partial.testimonials || {}) },
    pricing: { ...DEFAULT_SITE_CONFIG.pricing, ...(partial.pricing || {}) },
    qris: mergedQris,
    articlesSection: { ...DEFAULT_SITE_CONFIG.articlesSection, ...(partial.articlesSection || {}) },
    faq: { ...DEFAULT_SITE_CONFIG.faq, ...(partial.faq || {}) },
    legal: { ...DEFAULT_SITE_CONFIG.legal, ...(partial.legal || {}) },
    footer: { ...DEFAULT_SITE_CONFIG.footer, ...(partial.footer || {}) },
    seo: { ...DEFAULT_SITE_CONFIG.seo, ...(partial.seo || {}) },
    sectionVisibility: {
      ...DEFAULT_SITE_CONFIG.sectionVisibility,
      ...(partial.sectionVisibility || {}),
    },
    sectionOrder: (() => {
      if (!partial.sectionOrder || partial.sectionOrder.length === 0) {
        return DEFAULT_SITE_CONFIG.sectionOrder;
      }
      const order = [...partial.sectionOrder];
      for (const key of DEFAULT_SITE_CONFIG.sectionOrder) {
        if (!order.includes(key)) {
          const pricingIdx = order.indexOf('pricing');
          if (key === 'qris' && pricingIdx >= 0) {
            order.splice(pricingIdx + 1, 0, key);
          } else {
            order.push(key);
          }
        }
      }
      return order;
    })(),
  };
}

async function hydrateFileRef(ref: UploadedFileRef | null): Promise<UploadedFileRef | null> {
  if (!ref) return null;
  if (ref.url && ref.url.startsWith('idb://')) {
    const id = ref.url.replace('idb://', '');
    const dataUrl = await getBlobFromIdb(id);
    return dataUrl ? { ...ref, url: dataUrl } : ref;
  }
  return ref;
}

function dehydrateFileRef(ref: UploadedFileRef | null): UploadedFileRef | null {
  if (!ref) return null;
  if (ref.url && ref.url.startsWith('data:') && ref.id.startsWith('idb_')) {
    return { ...ref, url: `idb://${ref.id}` };
  }
  return ref;
}

function hashDataUrlId(dataUrl: string): string {
  let h = 2166136261;
  const step = Math.max(1, Math.floor(dataUrl.length / 512));
  for (let i = 0; i < dataUrl.length; i += step) {
    h ^= dataUrl.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `idb_asset_${dataUrl.length}_${(h >>> 0).toString(36)}`;
}

async function dehydrateDeepDataUrls<T>(value: T): Promise<T> {
  if (typeof value === 'string') {
    if (value.startsWith('data:') && value.length > 512) {
      const semiIdx = value.indexOf(';');
      const mime = semiIdx > 5 ? value.slice(5, semiIdx) : 'image/jpeg';
      const id = hashDataUrlId(value);
      await saveBlobToIdb(id, value, mime, id);
      return `idb://${id}` as unknown as T;
    }
    return value;
  }
  if (Array.isArray(value)) {
    const arr = await Promise.all(value.map((item) => dehydrateDeepDataUrls(item)));
    return arr as unknown as T;
  }
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value as Record<string, unknown>).map(async ([k, v]) => [
        k,
        await dehydrateDeepDataUrls(v),
      ])
    );
    return Object.fromEntries(entries) as T;
  }
  return value;
}

async function hydrateDeepIdbUrls<T>(value: T): Promise<T> {
  if (typeof value === 'string') {
    if (value.startsWith('idb://')) {
      const id = value.slice('idb://'.length);
      const dataUrl = await getBlobFromIdb(id);
      return (dataUrl || '') as unknown as T;
    }
    return value;
  }
  if (Array.isArray(value)) {
    const arr = await Promise.all(value.map((item) => hydrateDeepIdbUrls(item)));
    return arr as unknown as T;
  }
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value as Record<string, unknown>).map(async ([k, v]) => [
        k,
        await hydrateDeepIdbUrls(v),
      ])
    );
    return Object.fromEntries(entries) as T;
  }
  return value;
}

function generateRegistrationCode(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `IHI-${year}-${rand}`;
}

export const githubAdapter: PersistenceAdapter = {
  mode: 'github',

  getStorageLabel(): string {
    return getSupabase()
      ? 'GitHub Deploy + Supabase Cloud'
      : 'GitHub Static (LocalStorage + IndexedDB Persistence)';
  },

  async getConfig(): Promise<SiteConfig> {
    const sb = getSupabase();
    if (sb) {
      const { data } = await sb
        .from('site_config')
        .select('payload')
        .eq('id', 'main')
        .maybeSingle();
      if (data?.payload) {
        return mergeConfig(data.payload as Partial<SiteConfig>);
      }
    }
    const local = readLocal<Partial<SiteConfig> | null>(STORAGE_KEYS.config, null);
    const hydrated = local ? await hydrateDeepIdbUrls(local) : null;
    return mergeConfig(hydrated);
  },

  async saveConfig(config: SiteConfig): Promise<SiteConfig> {
    const next: SiteConfig = { ...config, updatedAt: new Date().toISOString() };
    const sb = getSupabase();
    if (sb) {
      await sb.from('site_config').upsert({
        id: 'main',
        payload: next,
        updated_at: next.updatedAt,
      });
    }
    const compactForLocal = await dehydrateDeepDataUrls(next);
    writeLocal(STORAGE_KEYS.config, compactForLocal);
    return next;
  },

  async listArticles(): Promise<Article[]> {
    const sb = getSupabase();
    if (sb) {
      const { data } = await sb
        .from('articles')
        .select('*')
        .order('published_at', { ascending: false });
      if (data && data.length > 0) {
        return data.map((row) => ({
          id: row.id,
          title: row.title,
          slug: row.slug,
          category: row.category,
          excerpt: row.excerpt,
          contentHtml: row.content_html,
          coverImage: row.cover_image,
          coverAlt: row.cover_alt || row.title,
          author: row.author,
          status: row.status,
          publishedAt: row.published_at,
          metaTitle: row.meta_title || row.title,
          metaDescription: row.meta_description || row.excerpt,
        }));
      }
    }
    const localArts = readLocal<Article[]>(STORAGE_KEYS.articles, DEFAULT_ARTICLES);
    return hydrateDeepIdbUrls(localArts);
  },

  async saveArticle(article: Article): Promise<Article> {
    const sb = getSupabase();
    if (sb) {
      await sb.from('articles').upsert({
        id: article.id,
        title: article.title,
        slug: article.slug,
        category: article.category,
        excerpt: article.excerpt,
        content_html: article.contentHtml,
        cover_image: article.coverImage,
        cover_alt: article.coverAlt,
        author: article.author,
        status: article.status,
        published_at: article.publishedAt,
        meta_title: article.metaTitle,
        meta_description: article.metaDescription,
      });
    }
    const current = readLocal<Article[]>(STORAGE_KEYS.articles, DEFAULT_ARTICLES);
    const compactArticle = await dehydrateDeepDataUrls(article);
    const exists = current.some((a) => a.id === compactArticle.id);
    const updated = exists
      ? current.map((a) => (a.id === compactArticle.id ? compactArticle : a))
      : [compactArticle, ...current];
    writeLocal(STORAGE_KEYS.articles, updated);
    return article;
  },

  async deleteArticle(id: string): Promise<void> {
    const sb = getSupabase();
    if (sb) {
      await sb.from('articles').delete().eq('id', id);
    }
    const current = readLocal<Article[]>(STORAGE_KEYS.articles, DEFAULT_ARTICLES);
    writeLocal(
      STORAGE_KEYS.articles,
      current.filter((a) => a.id !== id)
    );
  },

  async listRegistrations(): Promise<StudentRegistration[]> {
    const sb = getSupabase();
    if (sb) {
      const { data } = await sb
        .from('registrations')
        .select('payload')
        .order('created_at', { ascending: false });
      if (data) {
        return data.map((row) => row.payload as StudentRegistration);
      }
    }
    const raw = readLocal<StudentRegistration[]>(STORAGE_KEYS.registrations, []);
    const hydrated = await Promise.all(
      raw.map(async (reg) => ({
        ...reg,
        profilePhoto: await hydrateFileRef(reg.profilePhoto),
        documents: {
          akteKelahiran: await hydrateFileRef(reg.documents.akteKelahiran),
          kartuKeluarga: await hydrateFileRef(reg.documents.kartuKeluarga),
          ijazahSD: await hydrateFileRef(reg.documents.ijazahSD),
          ijazahSMP: await hydrateFileRef(reg.documents.ijazahSMP),
          pasFoto3x4: await hydrateFileRef(reg.documents.pasFoto3x4),
          buktiPembayaran: await hydrateFileRef(reg.documents.buktiPembayaran),
        },
      }))
    );
    return hydrated;
  },

  async lookupRegistration(codeOrNik: string, birthDate?: string): Promise<StudentRegistration | null> {
    const clean = codeOrNik.trim().toUpperCase();
    const list = await this.listRegistrations();
    return (
      list.find((r) => {
        const matchId =
          r.registrationCode.toUpperCase() === clean || r.nik.trim() === codeOrNik.trim();
        if (!matchId) return false;
        if (birthDate) return r.tanggalLahir === birthDate;
        return true;
      }) || null
    );
  },

  async createRegistration(data): Promise<StudentRegistration> {
    const now = new Date().toISOString();
    const reg: StudentRegistration = {
      ...data,
      id: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      registrationCode: generateRegistrationCode(),
      status: 'Menunggu Verifikasi',
      adminNotes: '',
      createdAt: now,
      updatedAt: now,
    };

    const sb = getSupabase();
    if (sb) {
      await sb.from('registrations').insert({
        id: reg.id,
        registration_code: reg.registrationCode,
        nik: reg.nik,
        status: reg.status,
        payload: reg,
        created_at: now,
      });
      return reg;
    }

    const storedReg: StudentRegistration = {
      ...reg,
      profilePhoto: dehydrateFileRef(reg.profilePhoto),
      documents: {
        akteKelahiran: dehydrateFileRef(reg.documents.akteKelahiran),
        kartuKeluarga: dehydrateFileRef(reg.documents.kartuKeluarga),
        ijazahSD: dehydrateFileRef(reg.documents.ijazahSD),
        ijazahSMP: dehydrateFileRef(reg.documents.ijazahSMP),
        pasFoto3x4: dehydrateFileRef(reg.documents.pasFoto3x4),
        buktiPembayaran: dehydrateFileRef(reg.documents.buktiPembayaran),
      },
    };
    const current = readLocal<StudentRegistration[]>(STORAGE_KEYS.registrations, []);
    writeLocal(STORAGE_KEYS.registrations, [storedReg, ...current]);
    return reg;
  },

  async updateRegistration(
    id: string,
    patch: Partial<StudentRegistration>
  ): Promise<StudentRegistration> {
    const list = await this.listRegistrations();
    const existing = list.find((r) => r.id === id);
    if (!existing) throw new Error('Data pendaftaran tidak ditemukan');
    const updated: StudentRegistration = {
      ...existing,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    const sb = getSupabase();
    if (sb) {
      await sb
        .from('registrations')
        .update({ status: updated.status, payload: updated })
        .eq('id', id);
      return updated;
    }

    const current = readLocal<StudentRegistration[]>(STORAGE_KEYS.registrations, []);
    const storedUpdated: StudentRegistration = {
      ...updated,
      profilePhoto: dehydrateFileRef(updated.profilePhoto),
      documents: {
        akteKelahiran: dehydrateFileRef(updated.documents.akteKelahiran),
        kartuKeluarga: dehydrateFileRef(updated.documents.kartuKeluarga),
        ijazahSD: dehydrateFileRef(updated.documents.ijazahSD),
        ijazahSMP: dehydrateFileRef(updated.documents.ijazahSMP),
        pasFoto3x4: dehydrateFileRef(updated.documents.pasFoto3x4),
        buktiPembayaran: dehydrateFileRef(updated.documents.buktiPembayaran),
      },
    };
    writeLocal(
      STORAGE_KEYS.registrations,
      current.map((r) => (r.id === id ? storedUpdated : r))
    );
    return updated;
  },

  async deleteRegistration(id: string): Promise<void> {
    const sb = getSupabase();
    if (sb) {
      await sb.from('registrations').delete().eq('id', id);
    }
    const current = readLocal<StudentRegistration[]>(STORAGE_KEYS.registrations, []);
    writeLocal(
      STORAGE_KEYS.registrations,
      current.filter((r) => r.id !== id)
    );
  },

  async uploadFile(file: File, category: 'document' | 'media' = 'document'): Promise<UploadedFileRef> {
    const now = new Date().toISOString();
    const sb = getSupabase();
    if (sb) {
      const bucket = category === 'media' ? 'site-media' : 'student-documents';
      const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error } = await sb.storage.from(bucket).upload(safeName, file, { upsert: true });
      if (!error) {
        const { data } = sb.storage.from(bucket).getPublicUrl(safeName);
        const ref: UploadedFileRef = {
          id: safeName,
          name: file.name,
          mimeType: file.type || 'application/octet-stream',
          size: file.size,
          url: data.publicUrl,
          uploadedAt: now,
        };
        if (category === 'media') {
          const mediaList = await this.listMedia();
          writeLocal(STORAGE_KEYS.media, [
            {
              id: ref.id,
              name: ref.name,
              url: ref.url,
              mimeType: ref.mimeType,
              size: ref.size,
              alt: ref.name.replace(/\.[^.]+$/, ''),
              createdAt: now,
            },
            ...mediaList,
          ]);
        }
        return ref;
      }
    }

    const id = `idb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const dataUrl = await fileToDataUrl(file);
    await saveBlobToIdb(id, dataUrl, file.type || 'application/octet-stream', file.name);

    const ref: UploadedFileRef = {
      id,
      name: file.name,
      mimeType: file.type || 'application/octet-stream',
      size: file.size,
      url: dataUrl,
      uploadedAt: now,
    };

    if (category === 'media') {
      const current = readLocal<MediaAsset[]>(STORAGE_KEYS.media, DEFAULT_MEDIA_ASSETS);
      writeLocal(STORAGE_KEYS.media, [
        {
          id,
          name: file.name,
          url: `idb://${id}`,
          mimeType: ref.mimeType,
          size: file.size,
          alt: file.name.replace(/\.[^.]+$/, ''),
          createdAt: now,
        },
        ...current,
      ]);
    }

    return ref;
  },

  async listMedia(): Promise<MediaAsset[]> {
    const raw = readLocal<MediaAsset[]>(STORAGE_KEYS.media, DEFAULT_MEDIA_ASSETS);
    return Promise.all(
      raw.map(async (item) => {
        if (item.url.startsWith('idb://')) {
          const dataUrl = await getBlobFromIdb(item.url.replace('idb://', ''));
          return dataUrl ? { ...item, url: dataUrl } : item;
        }
        return item;
      })
    );
  },

  async deleteMedia(id: string): Promise<void> {
    await deleteBlobFromIdb(id);
    const current = readLocal<MediaAsset[]>(STORAGE_KEYS.media, DEFAULT_MEDIA_ASSETS);
    writeLocal(
      STORAGE_KEYS.media,
      current.filter((m) => m.id !== id)
    );
  },

  async loginAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const expectedEmail = (
      process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@insanharapan.com'
    ).toLowerCase();
    const expectedPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'InsanHarapan2026!';

    const sb = getSupabase();
    if (sb) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (!error) {
        writeLocal(STORAGE_KEYS.adminSession, { loggedIn: true, email, at: Date.now() });
        return { ok: true };
      }
    }

    if (email.trim().toLowerCase() === expectedEmail && password === expectedPassword) {
      writeLocal(STORAGE_KEYS.adminSession, { loggedIn: true, email, at: Date.now() });
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Email atau password admin tidak sesuai. Periksa kembali kredensial Anda.',
    };
  },

  async checkAdminSession(): Promise<boolean> {
    const session = readLocal<{ loggedIn?: boolean } | null>(STORAGE_KEYS.adminSession, null);
    return Boolean(session?.loggedIn);
  },

  async logoutAdmin(): Promise<void> {
    const sb = getSupabase();
    if (sb) {
      await sb.auth.signOut().catch(() => {});
    }
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEYS.adminSession);
    }
  },
};
