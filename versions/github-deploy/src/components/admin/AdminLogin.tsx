'use client';

import React, { useState } from 'react';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import { ArrowLeft, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { activeAdapter } from '@/lib/activeAdapter';

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('admin@insanharapan.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await activeAdapter.loginAdmin(email, password);
      if (res.ok) {
        onSuccess();
      } else {
        setError(res.error || 'Login gagal. Periksa email dan password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#071428] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#C9A24D]/35 bg-white shadow-2xl">
        <div className="bg-[#0B1F3A] px-7 py-8 text-center text-white">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A24D]/20 text-[#F3DC9B] ring-1 ring-[#C9A24D]/40">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="font-luxury-display mt-4 text-2xl font-bold">
            Dashboard Admin CMS
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            Insan Harapan Indonesia • {activeAdapter.getStorageLabel()}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-7">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Email Admin
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-[#C9A24D] focus:outline-none focus:ring-2 focus:ring-[#C9A24D]/30"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-[#C9A24D] focus:outline-none focus:ring-2 focus:ring-[#C9A24D]/30"
            />
          </div>

          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-[#F3DC9B] transition-colors hover:bg-[#14335C] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Masuk ke Dashboard Admin
          </button>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
            <strong>Kredensial Default Awal:</strong> Email{' '}
            <code>admin@insanharapan.com</code> • Password <code>InsanHarapan2026!</code>{' '}
            (ubah melalui <code>.env</code> sebelum produksi).
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Website Utama
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
