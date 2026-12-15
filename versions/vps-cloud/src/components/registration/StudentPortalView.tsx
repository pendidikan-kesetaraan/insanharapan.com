'use client';

import React, { useEffect, useState } from 'react';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  LogOut,
  Search,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { calculateExactAge, formatDateDDMMYYYY } from '@/lib/age';
import { RegistrationForm } from './RegistrationForm';
import type { StudentRegistration } from '@/types/site';

interface StudentPortalViewProps {
  initialCode?: string;
}

export function StudentPortalView({ initialCode }: StudentPortalViewProps) {
  const { lookupRegistration, registrations } = useSite();
  const [query, setQuery] = useState(initialCode || '');
  const [activeStudent, setActiveStudent] = useState<StudentRegistration | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialCode) {
      setSearching(true);
      lookupRegistration(initialCode)
        .then((res) => {
          if (res) setActiveStudent(res);
        })
        .finally(() => setSearching(false));
    }
  }, [initialCode, lookupRegistration]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Masukkan Kode Pendaftaran (contoh: IHI-2026-1234) atau NIK 16 digit Anda.');
      return;
    }
    setError(null);
    setSearching(true);
    try {
      const found = await lookupRegistration(query.trim());
      if (!found) {
        setError('Data peserta tidak ditemukan. Periksa kembali Kode Pendaftaran atau NIK Anda.');
      } else {
        setActiveStudent(found);
      }
    } finally {
      setSearching(false);
    }
  };

  if (!activeStudent) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="ihi-card overflow-hidden rounded-3xl">
          <div className="ihi-header-card px-6 py-7 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A24D]/20 text-[#F3DC9B]">
              <UserCircle2 className="h-8 w-8" />
            </div>
            <h1 className="font-luxury-display mt-3 text-2xl font-bold">Portal Profil Siswa</h1>
            <p className="mt-1.5 text-xs opacity-85 sm:text-sm">
              Akses profil Anda untuk melihat status verifikasi, mengganti Pas Foto Formal, memperbarui biodata, dan melengkapi dokumen persyaratan.
            </p>
          </div>

          <form onSubmit={handleLookup} className="space-y-5 p-6 sm:p-8">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                Kode Pendaftaran atau NIK (16 Digit)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Contoh: IHI-2026-4821 atau 3276xxxxxxxxxxxx"
                  className="ihi-input w-full rounded-xl py-3.5 pl-4 pr-11 text-sm"
                />
                <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
              {error ? <p className="mt-2 text-xs font-semibold text-red-600">{error}</p> : null}
            </div>

            <button
              type="submit"
              disabled={searching}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              style={{
                backgroundColor: 'var(--ihi-primary-btn-bg)',
                color: 'var(--ihi-primary-btn-text)',
              }}
            >
              {searching ? 'Mencari Profil...' : 'Masuk ke Portal Profil Siswa'}
            </button>

            {registrations.length > 0 ? (
              <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--ihi-border-color)' }}>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9C7624]">
                  Pendaftaran Tersimpan di Perangkat Ini:
                </p>
                <div className="mt-2.5 space-y-2">
                  {registrations.slice(0, 3).map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setActiveStudent(reg)}
                      className="flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#C9A24D]"
                    >
                      <div>
                        <div className="font-bold text-[#0B1F3A]">{reg.namaLengkap}</div>
                        <div className="text-slate-500">
                          {reg.registrationCode} • {reg.jenjangPaket}
                        </div>
                      </div>
                      <span className="rounded-full bg-[#F6F0E1] px-2.5 py-1 font-bold text-[#9C7624]">
                        Buka
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="border-t pt-4 text-center text-xs" style={{ borderColor: 'var(--ihi-border-color)' }}>
              Belum mendaftar?{' '}
              <Link href="/daftar" className="font-bold underline" style={{ color: 'var(--ihi-text-primary)' }}>
                Isi Formulir Pendaftaran Online di sini
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const liveAge = calculateExactAge(activeStudent.tanggalLahir);

  return (
    <div className="space-y-6">
      {/* Top Status Banner */}
      <div className="ihi-card overflow-hidden rounded-3xl">
        <div className="ihi-header-card flex flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C9A24D] px-3 py-0.5 text-[11px] font-bold text-[#071428]">
                {activeStudent.registrationCode}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold">
                {activeStudent.jenjangPaket}
              </span>
              <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 text-[11px] font-bold text-emerald-200">
                Status: {activeStudent.status}
              </span>
            </div>
            <h1 className="font-luxury-display mt-2.5 text-2xl font-bold sm:text-3xl">
              {activeStudent.namaLengkap}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-3 text-xs opacity-90 sm:text-sm">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#E5C97B]" />
                Umur Real-Time: <strong>{liveAge.formatted}</strong>
              </span>
              <span>•</span>
              <span>Lahir: {formatDateDDMMYYYY(activeStudent.tanggalLahir)}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </Link>
            <button
              type="button"
              onClick={() => {
                setActiveStudent(null);
                setSavedNotice(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/25"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>

        {activeStudent.adminNotes ? (
          <div className="flex items-start gap-3 border-t border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-900 sm:px-8">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">Catatan dari Admin:</div>
              <p className="mt-0.5">{activeStudent.adminNotes}</p>
            </div>
          </div>
        ) : null}

        {savedNotice ? (
          <div className="flex items-center gap-2 border-t border-emerald-200 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 sm:px-8">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {savedNotice}
          </div>
        ) : null}
      </div>

      <RegistrationForm
        mode="edit"
        existingRegistration={activeStudent}
        onSuccess={(updated) => {
          setActiveStudent(updated);
          setSavedNotice('Profil, foto, dan dokumen persyaratan Anda berhasil diperbarui.');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
