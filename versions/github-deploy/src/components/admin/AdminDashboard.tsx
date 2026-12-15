'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ExternalLink,
  FileEdit,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Palette,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { activeAdapter } from '@/lib/activeAdapter';
import { useSite } from '@/context/SiteContext';
import { AdminLogin } from './AdminLogin';
import { OverviewTab } from './OverviewTab';
import { RegistrationsTab } from './RegistrationsTab';
import { ThemeCustomizerTab } from './ThemeCustomizerTab';
import { ContentEditorTab } from './ContentEditorTab';
import { MediaManagerTab } from './MediaManagerTab';
import { ArticlesManagerTab } from './ArticlesManagerTab';
import { SettingsBackupTab } from './SettingsBackupTab';

type AdminTab =
  | 'overview'
  | 'registrations'
  | 'theme'
  | 'content'
  | 'media'
  | 'articles'
  | 'settings';

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'registrations', label: 'Data Pendaftar & Berkas', icon: Users },
  { id: 'theme', label: 'Warna & Desain (Semua Elemen)', icon: Palette },
  { id: 'content', label: 'Edit Teks & Header', icon: FileEdit },
  { id: 'media', label: 'Galeri & Ubah Gambar', icon: ImageIcon },
  { id: 'articles', label: 'Manajemen Artikel', icon: FileText },
  { id: 'settings', label: 'Layout & Backup JSON', icon: Settings },
];

export function AdminDashboard() {
  const { refreshAll } = useSite();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    activeAdapter.checkAdminSession().then(setAuthed);
  }, []);

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071428] text-sm font-semibold text-[#F3DC9B]">
        Memeriksa sesi Dashboard Admin...
      </div>
    );
  }

  if (!authed) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAuthed(true);
          void refreshAll();
        }}
      />
    );
  }

  const handleLogout = async () => {
    await activeAdapter.logoutAdmin();
    setAuthed(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col justify-between bg-[#071428] text-white lg:flex">
        <div>
          <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A24D]/20 text-[#F3DC9B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-luxury-display truncate text-sm font-bold">
                Admin CMS Luxury
              </div>
              <div className="truncate text-[11px] text-slate-400">Insan Harapan Indonesia</div>
            </div>
          </div>

          <nav className="space-y-1 p-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-[#C9A24D] text-[#071428]'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/15"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat Website Live
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/20 px-4 py-2.5 text-xs font-bold text-red-200 hover:bg-red-500/30"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar Admin
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col justify-between bg-[#071428] p-4 text-white shadow-2xl">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-luxury-display text-sm font-bold">Admin CMS</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-xs font-bold ${
                        isActive ? 'bg-[#C9A24D] text-[#071428]' : 'text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/20 px-4 py-2.5 text-xs font-bold text-red-200"
            >
              <LogOut className="h-4 w-4" /> Keluar Admin
            </button>
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 shadow-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-luxury-display text-lg font-bold text-slate-900">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/daftar"
              className="hidden rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              Form Daftar
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-bold text-[#F3DC9B]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Preview Situs
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'overview' && (
            <OverviewTab onNavigateTab={(tab) => setActiveTab(tab as AdminTab)} />
          )}
          {activeTab === 'registrations' && <RegistrationsTab />}
          {activeTab === 'theme' && <ThemeCustomizerTab />}
          {activeTab === 'content' && <ContentEditorTab />}
          {activeTab === 'media' && <MediaManagerTab />}
          {activeTab === 'articles' && <ArticlesManagerTab />}
          {activeTab === 'settings' && <SettingsBackupTab />}
        </main>
      </div>
    </div>
  );
}
