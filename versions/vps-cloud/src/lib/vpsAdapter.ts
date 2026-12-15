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

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    credentials: 'include',
    headers: {
      ...(init?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Request gagal (${res.status})`);
  }
  return (await res.json()) as T;
}

export const vpsAdapter: PersistenceAdapter = {
  mode: 'vps',

  getStorageLabel(): string {
    return 'VPS Cloud Full-Stack (Prisma DB + Server Disk Uploads + JWT Auth)';
  },

  async getConfig(): Promise<SiteConfig> {
    try {
      const data = await apiJson<{ config: SiteConfig }>('/api/config');
      return data.config;
    } catch {
      return DEFAULT_SITE_CONFIG;
    }
  },

  async saveConfig(config: SiteConfig): Promise<SiteConfig> {
    const data = await apiJson<{ config: SiteConfig }>('/api/config', {
      method: 'PUT',
      body: JSON.stringify(config),
    });
    return data.config;
  },

  async listArticles(): Promise<Article[]> {
    try {
      const data = await apiJson<{ articles: Article[] }>('/api/articles');
      return data.articles;
    } catch {
      return DEFAULT_ARTICLES;
    }
  },

  async saveArticle(article: Article): Promise<Article> {
    const data = await apiJson<{ article: Article }>('/api/articles', {
      method: 'POST',
      body: JSON.stringify(article),
    });
    return data.article;
  },

  async deleteArticle(id: string): Promise<void> {
    await apiJson(`/api/articles/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  async listRegistrations(): Promise<StudentRegistration[]> {
    const data = await apiJson<{ registrations: StudentRegistration[] }>('/api/registrations');
    return data.registrations;
  },

  async lookupRegistration(
    codeOrNik: string,
    birthDate?: string
  ): Promise<StudentRegistration | null> {
    const params = new URLSearchParams({ lookup: codeOrNik.trim() });
    if (birthDate) params.set('dob', birthDate);
    const data = await apiJson<{ registration: StudentRegistration | null }>(
      `/api/registrations?${params.toString()}`
    );
    return data.registration;
  },

  async createRegistration(payload): Promise<StudentRegistration> {
    const data = await apiJson<{ registration: StudentRegistration }>('/api/registrations', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.registration;
  },

  async updateRegistration(
    id: string,
    patch: Partial<StudentRegistration>
  ): Promise<StudentRegistration> {
    const data = await apiJson<{ registration: StudentRegistration }>(
      `/api/registrations/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(patch),
      }
    );
    return data.registration;
  },

  async deleteRegistration(id: string): Promise<void> {
    await apiJson(`/api/registrations/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  async uploadFile(
    file: File,
    category: 'document' | 'media' = 'document'
  ): Promise<UploadedFileRef> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    const data = await apiJson<{ file: UploadedFileRef }>('/api/uploads', {
      method: 'POST',
      body: formData,
    });
    return data.file;
  },

  async listMedia(): Promise<MediaAsset[]> {
    try {
      const data = await apiJson<{ media: MediaAsset[] }>('/api/uploads?category=media');
      return [...data.media, ...DEFAULT_MEDIA_ASSETS];
    } catch {
      return DEFAULT_MEDIA_ASSETS;
    }
  },

  async deleteMedia(id: string): Promise<void> {
    if (id.startsWith('media-')) return;
    await apiJson(`/api/files/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  async loginAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    try {
      await apiJson('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Login gagal',
      };
    }
  },

  async checkAdminSession(): Promise<boolean> {
    try {
      const data = await apiJson<{ authenticated: boolean }>('/api/auth/me');
      return Boolean(data.authenticated);
    } catch {
      return false;
    }
  },

  async logoutAdmin(): Promise<void> {
    await apiJson('/api/auth/logout', { method: 'POST' }).catch(() => {});
  },
};
