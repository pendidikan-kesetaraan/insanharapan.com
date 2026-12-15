'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_ARTICLES,
  DEFAULT_MEDIA_ASSETS,
  DEFAULT_SITE_CONFIG,
} from '@/data/defaultConfig';
import type { ElementFontChoice, ElementFontKey, ElementFonts } from '@/data/fontCatalog';
import { activeAdapter } from '@/lib/activeAdapter';
import { applyThemeToRoot } from '@/lib/themeCss';
import type {
  Article,
  MediaAsset,
  SiteConfig,
  StudentRegistration,
  ThemeTokens,
  UploadedFileRef,
} from '@/types/site';

export type AdminPreviewPageTarget =
  | 'home'
  | 'articles'
  | 'article-detail'
  | 'daftar'
  | 'legal';

interface SiteContextValue {
  config: SiteConfig;
  articles: Article[];
  registrations: StudentRegistration[];
  media: MediaAsset[];
  loading: boolean;
  storageLabel: string;
  adapterMode: 'github' | 'vps';
  previewPageTarget: AdminPreviewPageTarget;
  previewSectionAnchor: string | null;
  setAdminPreviewFocus: (page: AdminPreviewPageTarget, sectionId?: string | null) => void;
  resolveAssetUrl: (url: string) => string;
  setLiveConfig: (next: SiteConfig) => void;
  updateConfig: (next: SiteConfig) => Promise<void>;
  patchConfig: (updater: (prev: SiteConfig) => SiteConfig) => Promise<void>;
  updateThemeToken: <K extends keyof ThemeTokens>(key: K, value: ThemeTokens[K]) => void;
  updateElementFont: (key: ElementFontKey, value: ElementFontChoice) => void;
  updateElementFontsBatch: (patch: Partial<ElementFonts>) => void;
  commitCurrentConfig: () => Promise<void>;
  resetToDefaultConfig: () => Promise<void>;
  refreshAll: () => Promise<void>;
  saveArticle: (article: Article) => Promise<Article>;
  deleteArticle: (id: string) => Promise<void>;
  createRegistration: (
    data: Omit<
      StudentRegistration,
      'id' | 'registrationCode' | 'status' | 'adminNotes' | 'createdAt' | 'updatedAt'
    >
  ) => Promise<StudentRegistration>;
  updateRegistration: (
    id: string,
    patch: Partial<StudentRegistration>
  ) => Promise<StudentRegistration>;
  deleteRegistration: (id: string) => Promise<void>;
  lookupRegistration: (codeOrNik: string, birthDate?: string) => Promise<StudentRegistration | null>;
  uploadFile: (file: File, category?: 'document' | 'media') => Promise<UploadedFileRef>;
  deleteMedia: (id: string) => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function resolvePublicAsset(url: string): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('blob:') ||
    url.startsWith('/api/')
  ) {
    return url;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (basePath && url.startsWith('/') && !url.startsWith(basePath)) {
    return `${basePath}${url}`;
  }
  return url;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [registrations, setRegistrations] = useState<StudentRegistration[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>(DEFAULT_MEDIA_ASSETS);
  const [loading, setLoading] = useState(true);
  const [previewPageTarget, setPreviewPageTarget] = useState<AdminPreviewPageTarget>('home');
  const [previewSectionAnchor, setPreviewSectionAnchor] = useState<string | null>(null);

  const setAdminPreviewFocus = useCallback(
    (page: AdminPreviewPageTarget, sectionId?: string | null) => {
      setPreviewPageTarget(page);
      setPreviewSectionAnchor(sectionId ?? null);
    },
    []
  );

  const refreshAll = useCallback(async () => {
    try {
      const [cfg, arts, regs, med] = await Promise.all([
        activeAdapter.getConfig(),
        activeAdapter.listArticles(),
        activeAdapter.listRegistrations().catch(() => []),
        activeAdapter.listMedia().catch(() => DEFAULT_MEDIA_ASSETS),
      ]);
      setConfig(cfg);
      applyThemeToRoot(cfg.theme, cfg.fonts);
      setArticles(arts);
      setRegistrations(regs);
      setMedia(med);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    applyThemeToRoot(config.theme, config.fonts);
  }, [config.theme, config.fonts]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const setLiveConfig = useCallback((next: SiteConfig) => {
    setConfig(next);
    applyThemeToRoot(next.theme, next.fonts);
  }, []);

  const updateConfig = useCallback(async (next: SiteConfig) => {
    setConfig(next);
    applyThemeToRoot(next.theme, next.fonts);
    await activeAdapter.saveConfig(next);
  }, []);

  const patchConfig = useCallback(async (updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => {
      const next = updater(prev);
      applyThemeToRoot(next.theme, next.fonts);
      void activeAdapter.saveConfig(next);
      return next;
    });
  }, []);

  const updateThemeToken = useCallback(
    <K extends keyof ThemeTokens>(key: K, value: ThemeTokens[K]) => {
      setConfig((prev) => {
        const next: SiteConfig = {
          ...prev,
          theme: {
            ...prev.theme,
            [key]: value,
          },
        };
        applyThemeToRoot(next.theme, next.fonts);
        return next;
      });
    },
    []
  );

  const updateElementFont = useCallback((key: ElementFontKey, value: ElementFontChoice) => {
    setConfig((prev) => {
      const next: SiteConfig = {
        ...prev,
        fonts: {
          ...prev.fonts,
          [key]: value,
        },
      };
      applyThemeToRoot(next.theme, next.fonts);
      return next;
    });
  }, []);

  const updateElementFontsBatch = useCallback((patch: Partial<ElementFonts>) => {
    setConfig((prev) => {
      const next: SiteConfig = {
        ...prev,
        fonts: {
          ...prev.fonts,
          ...patch,
        },
      };
      applyThemeToRoot(next.theme, next.fonts);
      return next;
    });
  }, []);

  const commitCurrentConfig = useCallback(async () => {
    await activeAdapter.saveConfig(config);
  }, [config]);

  const resetToDefaultConfig = useCallback(async () => {
    await updateConfig(DEFAULT_SITE_CONFIG);
  }, [updateConfig]);

  const saveArticle = useCallback(async (article: Article) => {
    const saved = await activeAdapter.saveArticle(article);
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === saved.id);
      return exists ? prev.map((a) => (a.id === saved.id ? saved : a)) : [saved, ...prev];
    });
    return saved;
  }, []);

  const deleteArticle = useCallback(async (id: string) => {
    await activeAdapter.deleteArticle(id);
    setArticles((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const createRegistration = useCallback(
    async (
      data: Omit<
        StudentRegistration,
        'id' | 'registrationCode' | 'status' | 'adminNotes' | 'createdAt' | 'updatedAt'
      >
    ) => {
      const created = await activeAdapter.createRegistration(data);
      setRegistrations((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateRegistration = useCallback(
    async (id: string, patch: Partial<StudentRegistration>) => {
      const updated = await activeAdapter.updateRegistration(id, patch);
      setRegistrations((prev) => prev.map((r) => (r.id === id ? updated : r)));
      return updated;
    },
    []
  );

  const deleteRegistration = useCallback(async (id: string) => {
    await activeAdapter.deleteRegistration(id);
    setRegistrations((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const lookupRegistration = useCallback(
    async (codeOrNik: string, birthDate?: string) => {
      return activeAdapter.lookupRegistration(codeOrNik, birthDate);
    },
    []
  );

  const uploadFile = useCallback(
    async (file: File, category: 'document' | 'media' = 'document') => {
      const uploaded = await activeAdapter.uploadFile(file, category);
      if (category === 'media') {
        const refreshedMedia = await activeAdapter.listMedia();
        setMedia(refreshedMedia);
      }
      return uploaded;
    },
    []
  );

  const deleteMedia = useCallback(async (id: string) => {
    await activeAdapter.deleteMedia(id);
    setMedia((prev) => prev.filter((m) => m.id !== id));
  }, []);

  return (
    <SiteContext.Provider
      value={{
        config,
        articles,
        registrations,
        media,
        loading,
        storageLabel: activeAdapter.getStorageLabel(),
        adapterMode: activeAdapter.mode,
        previewPageTarget,
        previewSectionAnchor,
        setAdminPreviewFocus,
        resolveAssetUrl: resolvePublicAsset,
        setLiveConfig,
        updateConfig,
        patchConfig,
        updateThemeToken,
        updateElementFont,
        updateElementFontsBatch,
        commitCurrentConfig,
        resetToDefaultConfig,
        refreshAll,
        saveArticle,
        deleteArticle,
        createRegistration,
        updateRegistration,
        deleteRegistration,
        lookupRegistration,
        uploadFile,
        deleteMedia,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
