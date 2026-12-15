'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  FileUp,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { calculateExactAge, formatDateDDMMYYYY } from '@/lib/age';
import { getDistricts, getProvinces, getRegencies, getVillages } from '@/lib/regions';
import type { RegionOption } from '@/data/regionsFallback';
import {
  ALLOWED_UPLOAD_MIMES,
  DOCUMENT_RULES,
  GRADUATION_YEARS,
  MAX_UPLOAD_BYTES,
  registrationSchema,
  validateRequiredDocuments,
  type RegistrationFormValues,
} from '@/lib/validation';
import { buildWhatsAppUrl, trackConversionEvent } from '@/lib/tracking';
import { DocumentHoverPreview } from '@/components/preview/DocumentHoverPreview';
import {
  DocumentLightboxModal,
  type LightboxItem,
} from '@/components/preview/DocumentLightboxModal';
import type {
  DocumentFieldKey,
  PaketLevel,
  StudentRegistration,
  UploadedFileRef,
} from '@/types/site';

interface RegistrationFormProps {
  initialPaket?: PaketLevel;
  mode?: 'create' | 'edit';
  existingRegistration?: StudentRegistration;
  onSuccess?: (reg: StudentRegistration) => void;
}

function useLiveToday(): Date {
  const [today, setToday] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      setToday((prev) =>
        prev.getDate() !== now.getDate() ||
        prev.getMonth() !== now.getMonth() ||
        prev.getFullYear() !== now.getFullYear()
          ? now
          : prev
      );
    }, 60_000);
    return () => clearInterval(id);
  }, []);
  return today;
}

export function RegistrationForm({
  initialPaket,
  mode = 'create',
  existingRegistration,
  onSuccess,
}: RegistrationFormProps) {
  const { config, createRegistration, updateRegistration, uploadFile } = useSite();
  const today = useLiveToday();

  const [provinces, setProvinces] = useState<RegionOption[]>([]);
  const [regencies, setRegencies] = useState<RegionOption[]>([]);
  const [districts, setDistricts] = useState<RegionOption[]>([]);
  const [villages, setVillages] = useState<RegionOption[]>([]);
  const [loadingRegion, setLoadingRegion] = useState<'prov' | 'kota' | 'kec' | 'kel' | null>(null);

  const [profilePhoto, setProfilePhoto] = useState<UploadedFileRef | null>(
    existingRegistration?.profilePhoto || null
  );
  const [documents, setDocuments] = useState<Record<DocumentFieldKey, UploadedFileRef | null>>(
    existingRegistration?.documents || {
      akteKelahiran: null,
      kartuKeluarga: null,
      ijazahSD: null,
      ijazahSMP: null,
      pasFoto3x4: null,
      buktiPembayaran: null,
    }
  );
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [docErrors, setDocErrors] = useState<Partial<Record<DocumentFieldKey, string>>>({});
  const [uploadAlert, setUploadAlert] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedReg, setSubmittedReg] = useState<StudentRegistration | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: existingRegistration
      ? {
          namaLengkap: existingRegistration.namaLengkap,
          gender: existingRegistration.gender,
          jenjangPaket: existingRegistration.jenjangPaket,
          tempatLahir: existingRegistration.tempatLahir,
          tanggalLahir: existingRegistration.tanggalLahir,
          alamatLengkap: existingRegistration.alamatLengkap,
          provinsiId: existingRegistration.provinsiId,
          provinsiNama: existingRegistration.provinsiNama,
          kotaId: existingRegistration.kotaId,
          kotaNama: existingRegistration.kotaNama,
          kecamatanId: existingRegistration.kecamatanId,
          kecamatanNama: existingRegistration.kecamatanNama,
          kelurahanId: existingRegistration.kelurahanId,
          kelurahanNama: existingRegistration.kelurahanNama,
          nik: existingRegistration.nik,
          namaIbuKandung: existingRegistration.namaIbuKandung,
          ijazahTerakhir: existingRegistration.ijazahTerakhir,
          tahunLulus: existingRegistration.tahunLulus,
          nomorWhatsapp: existingRegistration.nomorWhatsapp,
          email: existingRegistration.email,
        }
      : {
          namaLengkap: '',
          gender: undefined,
          jenjangPaket: initialPaket || 'Paket C',
          tempatLahir: '',
          tanggalLahir: '',
          alamatLengkap: '',
          provinsiId: '',
          provinsiNama: '',
          kotaId: '',
          kotaNama: '',
          kecamatanId: '',
          kecamatanNama: '',
          kelurahanId: '',
          kelurahanNama: '',
          nik: '',
          namaIbuKandung: '',
          ijazahTerakhir: 'SMP',
          tahunLulus: '2024',
          nomorWhatsapp: '',
          email: '',
        },
  });

  const watchedPaket = watch('jenjangPaket');
  const watchedDob = watch('tanggalLahir');
  const watchedNik = watch('nik') || '';
  const watchedProvId = watch('provinsiId');
  const watchedKotaId = watch('kotaId');
  const watchedKecId = watch('kecamatanId');

  // Exact real-time calendar age ("... Tahun ... Bulan ... Hari")
  const liveAge = useMemo(() => calculateExactAge(watchedDob, today), [watchedDob, today]);

  // Load Provinces
  useEffect(() => {
    setLoadingRegion('prov');
    getProvinces()
      .then(setProvinces)
      .finally(() => setLoadingRegion(null));
  }, []);

  // Load Regencies when Province changes
  useEffect(() => {
    if (!watchedProvId) {
      setRegencies([]);
      return;
    }
    setLoadingRegion('kota');
    getRegencies(watchedProvId)
      .then(setRegencies)
      .finally(() => setLoadingRegion(null));
  }, [watchedProvId]);

  // Load Districts when Regency changes
  useEffect(() => {
    if (!watchedKotaId) {
      setDistricts([]);
      return;
    }
    setLoadingRegion('kec');
    getDistricts(watchedKotaId)
      .then(setDistricts)
      .finally(() => setLoadingRegion(null));
  }, [watchedKotaId]);

  // Load Villages when District changes
  useEffect(() => {
    if (!watchedKecId) {
      setVillages([]);
      return;
    }
    setLoadingRegion('kel');
    getVillages(watchedKecId)
      .then(setVillages)
      .finally(() => setLoadingRegion(null));
  }, [watchedKecId]);

  // Build unified Lightbox gallery list for Profile Photo + all uploaded documents
  const lightboxItems: LightboxItem[] = useMemo(() => {
    const list: LightboxItem[] = [];
    if (profilePhoto) {
      list.push({ label: 'Foto Profil (Pas Foto Formal)', file: profilePhoto });
    }
    for (const rule of DOCUMENT_RULES) {
      const file = documents[rule.key];
      if (file) list.push({ label: rule.label, file });
    }
    return list;
  }, [profilePhoto, documents]);

  const openLightboxForFile = (fileId: string) => {
    const idx = lightboxItems.findIndex((item) => item.file.id === fileId);
    if (idx >= 0) setLightboxIdx(idx);
  };

  const handleFileUpload = async (
    slot: 'profilePhoto' | DocumentFieldKey,
    file: File | undefined,
    imageOnly = false
  ) => {
    if (!file) return;
    setUploadAlert(null);

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadAlert(`Ukuran file "${file.name}" melebihi batas maksimal 10MB.`);
      return;
    }
    const allowed = imageOnly
      ? ['image/jpeg', 'image/png', 'image/webp']
      : ALLOWED_UPLOAD_MIMES;
    if (!allowed.includes(file.type)) {
      setUploadAlert(
        imageOnly
          ? 'Format foto harus JPG, PNG, atau WEBP.'
          : 'Format dokumen harus JPG, PNG, WEBP, atau PDF.'
      );
      return;
    }

    setUploadingSlot(slot);
    try {
      const uploaded = await uploadFile(file, 'document');
      if (slot === 'profilePhoto') {
        setProfilePhoto(uploaded);
      } else {
        setDocuments((prev) => ({ ...prev, [slot]: uploaded }));
        setDocErrors((prev) => {
          const copy = { ...prev };
          delete copy[slot];
          return copy;
        });
      }
    } catch (err) {
      setUploadAlert(err instanceof Error ? err.message : 'Gagal mengunggah file.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const onSubmitForm = async (values: RegistrationFormValues) => {
    const requiredDocErrs = validateRequiredDocuments(values.jenjangPaket, documents);
    if (Object.keys(requiredDocErrs).length > 0) {
      setDocErrors(requiredDocErrs);
      setUploadAlert('Mohon lengkapi seluruh dokumen persyaratan wajib sesuai jenjang paket yang dipilih.');
      return;
    }

    setSubmitting(true);
    setUploadAlert(null);
    try {
      let saved: StudentRegistration;
      if (mode === 'edit' && existingRegistration) {
        saved = await updateRegistration(existingRegistration.id, {
          ...values,
          profilePhoto,
          documents,
        });
      } else {
        saved = await createRegistration({
          ...values,
          profilePhoto,
          documents,
        });
        trackConversionEvent('CompleteRegistration', {
          program: values.jenjangPaket,
          province: values.provinsiNama,
        });
      }
      setSubmittedReg(saved);
      onSuccess?.(saved);
    } catch (err) {
      setUploadAlert(err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan pendaftaran.');
    } finally {
      setSubmitting(false);
    }
  };

  // Success Confirmation View (Create mode)
  if (mode === 'create' && submittedReg) {
    const waConfirmMsg = `Halo Admin Insan Harapan Indonesia, saya telah mendaftar online.\n\nKode Pendaftaran: ${submittedReg.registrationCode}\nNama Lengkap: ${submittedReg.namaLengkap}\nJenjang: ${submittedReg.jenjangPaket}\nTanggal Lahir: ${formatDateDDMMYYYY(submittedReg.tanggalLahir)} (${calculateExactAge(submittedReg.tanggalLahir).formatted})\nDomisili: ${submittedReg.kelurahanNama}, ${submittedReg.kecamatanNama}, ${submittedReg.kotaNama}, ${submittedReg.provinsiNama}\n\nMohon bantu proses verifikasi dokumen saya. Terima kasih.`;
    const waUrl = buildWhatsAppUrl(config.hero.whatsappNumber, waConfirmMsg);

    return (
      <div className="ihi-card mx-auto max-w-3xl overflow-hidden rounded-3xl">
        <div className="ihi-header-card px-6 py-8 text-center sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-2 ring-emerald-400/40">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="font-luxury-display mt-4 text-2xl font-bold sm:text-3xl">
            Pendaftaran Berhasil Dikirim!
          </h2>
          <p className="mt-2 text-sm opacity-90">
            Simpan Kode Pendaftaran Anda di bawah ini untuk memantau status verifikasi dan melengkapi profil di Portal Siswa.
          </p>
        </div>

        <div className="space-y-6 p-6 sm:p-10">
          <div className="ihi-glass-card rounded-2xl p-5 text-center">
            <div className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ihi-accent-gold)' }}>
              Kode Pendaftaran Peserta
            </div>
            <div className="font-luxury-display mt-1 text-3xl font-bold tracking-wider" style={{ color: 'var(--ihi-text-primary)' }}>
              {submittedReg.registrationCode}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--ihi-border-color)' }}>
              <span className="text-xs text-slate-500">Nama Lengkap</span>
              <div className="font-bold">{submittedReg.namaLengkap}</div>
            </div>
            <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--ihi-border-color)' }}>
              <span className="text-xs text-slate-500">Jenjang Dipilih</span>
              <div className="font-bold">{submittedReg.jenjangPaket}</div>
            </div>
            <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--ihi-border-color)' }}>
              <span className="text-xs text-slate-500">Umur Saat Ini (Real-Time)</span>
              <div className="font-bold">{calculateExactAge(submittedReg.tanggalLahir).formatted}</div>
            </div>
            <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--ihi-border-color)' }}>
              <span className="text-xs text-slate-500">Status Berkas</span>
              <div className="font-bold text-amber-700">{submittedReg.status}</div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('Contact', { source: 'registration_success_wa' })}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              style={{ backgroundColor: 'var(--ihi-wa-btn-bg)', color: 'var(--ihi-wa-btn-text)' }}
            >
              <MessageCircle className="h-5 w-5" />
              Konfirmasi ke WhatsApp Admin
            </a>
            <Link
              href={`/portal-siswa?kode=${encodeURIComponent(submittedReg.registrationCode)}`}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              style={{
                backgroundColor: 'var(--ihi-primary-btn-bg)',
                color: 'var(--ihi-primary-btn-text)',
              }}
            >
              <UserCheck className="h-5 w-5" />
              Buka Portal Profil Siswa
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-8" noValidate>
        {/* CARD 1: FOTO PROFIL (PAS FOTO FORMAL) */}
        <section className="ihi-card overflow-hidden rounded-3xl">
          <div className="ihi-header-card flex flex-wrap items-center justify-between gap-2 px-6 py-5">
            <div>
              <h2 className="font-luxury-display text-lg font-bold sm:text-xl">
                Foto Profil Peserta (Pas Foto Formal)
              </h2>
              <p className="mt-0.5 text-xs opacity-80">
                Unggah pas foto formal yang jelas dan rapi. Foto dapat diganti kapan saja di Portal Siswa.
              </p>
            </div>
            <span
              className="rounded-full px-3 py-1 text-[11px] font-bold"
              style={{
                backgroundColor: 'rgba(201,162,77,0.2)',
                color: 'var(--ihi-header-card-subtext)',
              }}
            >
              Pas Foto Formal
            </span>
          </div>

          <div className="flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C9A24D]/50 bg-slate-100 shadow-md">
              {profilePhoto ? (
                <img
                  src={profilePhoto.url}
                  alt="Foto Profil Formal"
                  onClick={() => openLightboxForFile(profilePhoto.id)}
                  className="h-full w-full cursor-pointer object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                  <Camera className="h-8 w-8" />
                  <span className="mt-1 text-[10px] font-semibold">Belum Ada Foto</span>
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--ihi-primary-btn-bg)',
                    color: 'var(--ihi-primary-btn-text)',
                  }}
                >
                  {uploadingSlot === 'profilePhoto' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {profilePhoto ? 'Ganti Foto Profil' : 'Upload Foto Profil Formal'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleFileUpload('profilePhoto', e.target.files?.[0], true)}
                  />
                </label>

                {profilePhoto ? (
                  <button
                    type="button"
                    onClick={() => setProfilePhoto(null)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" />
                    Hapus
                  </button>
                ) : null}
              </div>

              {profilePhoto ? (
                <div className="max-w-md">
                  <DocumentHoverPreview
                    file={profilePhoto}
                    label="Foto Profil Formal"
                    onOpenLightbox={() => openLightboxForFile(profilePhoto.id)}
                    compact
                  />
                </div>
              ) : (
                <p className="text-xs" style={{ color: 'var(--ihi-text-muted)' }}>
                  Format JPG, PNG, atau WEBP (Maks 5MB). Arahkan kursor pada file setelah diunggah untuk melihat preview otomatis.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* CARD 2: 17 BIODATA LENGKAP PESERTA */}
        <section className="ihi-card overflow-hidden rounded-3xl">
          <div className="ihi-header-card px-6 py-5">
            <h2 className="font-luxury-display text-lg font-bold sm:text-xl">
              Biodata Lengkap Peserta Didik (17 Data Wajib)
            </h2>
            <p className="mt-0.5 text-xs opacity-80">
              Pastikan seluruh biodata diisi akurat sesuai Kartu Keluarga (KK) dan Akte Kelahiran.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
            {/* 1. Nama Lengkap */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                1. Nama Lengkap <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap sesuai Akte Kelahiran / KK"
                {...register('namaLengkap')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.namaLengkap ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.namaLengkap.message}
                </p>
              ) : null}
            </div>

            {/* 2. Gender (L / P) */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                2. Gender (L / P) <span className="text-red-600">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: 'L' as const, label: 'L — Laki-laki' },
                  { val: 'P' as const, label: 'P — Perempuan' },
                ].map((opt) => {
                  const selected = watch('gender') === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setValue('gender', opt.val, { shouldValidate: true })}
                      className="min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-bold transition-all"
                      style={{
                        backgroundColor: selected ? 'var(--ihi-tab-active-bg)' : 'var(--ihi-input-bg)',
                        color: selected ? 'var(--ihi-tab-active-text)' : 'var(--ihi-input-text)',
                        border: `1px solid ${selected ? 'var(--ihi-accent-gold)' : 'var(--ihi-input-border)'}`,
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {errors.gender ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.gender.message}
                </p>
              ) : null}
            </div>

            {/* 3. Jenjang Paket yang Dipilih */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                3. Jenjang Paket yang Dipilih <span className="text-red-600">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Paket A', 'Paket B', 'Paket C'] as PaketLevel[]).map((paket) => {
                  const selected = watchedPaket === paket;
                  return (
                    <button
                      key={paket}
                      type="button"
                      onClick={() => {
                        setValue('jenjangPaket', paket, { shouldValidate: true });
                        setDocErrors({});
                      }}
                      className="min-h-[46px] rounded-xl px-3 py-2.5 text-xs font-bold transition-all sm:text-sm"
                      style={{
                        backgroundColor: selected ? 'var(--ihi-tab-active-bg)' : 'var(--ihi-input-bg)',
                        color: selected ? 'var(--ihi-tab-active-text)' : 'var(--ihi-input-text)',
                        border: `1px solid ${selected ? 'var(--ihi-accent-gold)' : 'var(--ihi-input-border)'}`,
                      }}
                    >
                      {paket}
                    </button>
                  );
                })}
              </div>
              {errors.jenjangPaket ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.jenjangPaket.message}
                </p>
              ) : null}
            </div>

            {/* 4. Tempat Lahir */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                4. Tempat Lahir <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Contoh: Kota Depok"
                {...register('tempatLahir')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.tempatLahir ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.tempatLahir.message}
                </p>
              ) : null}
            </div>

            {/* 5. Tanggal Lahir (Format tampil dd/mm/yyyy + Kalender) */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                5. Tanggal Lahir (dd/mm/yyyy) <span className="text-red-600">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  readOnly
                  value={watchedDob ? formatDateDDMMYYYY(watchedDob) : ''}
                  placeholder="dd/mm/yyyy — klik pilih kalender"
                  onClick={() => {
                    const el = dateInputRef.current;
                    if (!el) return;
                    if (typeof el.showPicker === 'function') {
                      el.showPicker();
                    } else {
                      el.focus();
                    }
                  }}
                  className="ihi-input w-full cursor-pointer rounded-xl px-4 py-3 pr-11 text-sm font-semibold"
                />
                <Calendar className="pointer-events-none absolute right-3.5 h-4 w-4 text-[#9C7624]" />
                <input
                  ref={dateInputRef}
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  min="1940-01-01"
                  value={watchedDob || ''}
                  onChange={(e) =>
                    setValue('tanggalLahir', e.target.value, { shouldValidate: true })
                  }
                  aria-label="Pilih Tanggal Lahir"
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
              </div>
              {errors.tanggalLahir ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.tanggalLahir.message}
                </p>
              ) : null}
            </div>

            {/* 6. Umur (Read-only, Real-Time Auto "... Tahun ... Bulan ... Hari") */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                <span>6. Umur (Otomatis &amp; Real-Time)</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  <Clock className="h-3 w-3" />
                  Auto-Update Mengikuti Tanggal Hari Ini
                </span>
              </label>
              <input
                type="text"
                readOnly
                value={
                  liveAge.isValid
                    ? liveAge.formatted
                    : 'Akan terhitung otomatis setelah Tanggal Lahir diisi (... Tahun ... Bulan ... Hari)'
                }
                className="w-full cursor-not-allowed rounded-xl border border-dashed border-[#C9A24D]/70 bg-[#F7F3EA] px-4 py-3 text-sm font-bold text-[#0B1F3A]"
              />
            </div>

            {/* 7. Alamat Lengkap */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                7. Alamat Lengkap (Nomor rumah / Jalan / Komplek) <span className="text-red-600">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="Contoh: Jl. Merpati Raya No. 18, RT 02 / RW 05, Komplek Graha Harapan"
                {...register('alamatLengkap')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.alamatLengkap ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.alamatLengkap.message}
                </p>
              ) : null}
            </div>

            {/* 8. Provinsi */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                8. Provinsi <span className="text-red-600">*</span>
              </label>
              <select
                value={watchedProvId}
                onChange={(e) => {
                  const id = e.target.value;
                  const opt = provinces.find((p) => p.id === id);
                  setValue('provinsiId', id, { shouldValidate: true });
                  setValue('provinsiNama', opt?.name || '', { shouldValidate: true });
                  setValue('kotaId', '');
                  setValue('kotaNama', '');
                  setValue('kecamatanId', '');
                  setValue('kecamatanNama', '');
                  setValue('kelurahanId', '');
                  setValue('kelurahanNama', '');
                  setDistricts([]);
                  setVillages([]);
                }}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              >
                <option value="">
                  {loadingRegion === 'prov' ? 'Memuat daftar Provinsi...' : '-- Pilih Provinsi --'}
                </option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              {errors.provinsiId ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.provinsiId.message}
                </p>
              ) : null}
            </div>

            {/* 9. Kota/Kabupaten */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                9. Kota / Kabupaten <span className="text-red-600">*</span>
              </label>
              <select
                disabled={!watchedProvId}
                value={watchedKotaId}
                onChange={(e) => {
                  const id = e.target.value;
                  const opt = regencies.find((r) => r.id === id);
                  setValue('kotaId', id, { shouldValidate: true });
                  setValue('kotaNama', opt?.name || '', { shouldValidate: true });
                  setValue('kecamatanId', '');
                  setValue('kecamatanNama', '');
                  setValue('kelurahanId', '');
                  setValue('kelurahanNama', '');
                  setVillages([]);
                }}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm disabled:opacity-55"
              >
                <option value="">
                  {!watchedProvId
                    ? '-- Pilih Provinsi Terlebih Dahulu --'
                    : loadingRegion === 'kota'
                      ? 'Memuat Kota/Kabupaten...'
                      : '-- Pilih Kota / Kabupaten --'}
                </option>
                {regencies.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              {errors.kotaId ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.kotaId.message}
                </p>
              ) : null}
            </div>

            {/* 10. Kecamatan */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                10. Kecamatan <span className="text-red-600">*</span>
              </label>
              <select
                disabled={!watchedKotaId}
                value={watchedKecId}
                onChange={(e) => {
                  const id = e.target.value;
                  const opt = districts.find((d) => d.id === id);
                  setValue('kecamatanId', id, { shouldValidate: true });
                  setValue('kecamatanNama', opt?.name || '', { shouldValidate: true });
                  setValue('kelurahanId', '');
                  setValue('kelurahanNama', '');
                }}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm disabled:opacity-55"
              >
                <option value="">
                  {!watchedKotaId
                    ? '-- Pilih Kota/Kabupaten Terlebih Dahulu --'
                    : loadingRegion === 'kec'
                      ? 'Memuat Kecamatan...'
                      : '-- Pilih Kecamatan --'}
                </option>
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              {errors.kecamatanId ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.kecamatanId.message}
                </p>
              ) : null}
            </div>

            {/* 11. Kelurahan/Desa */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                11. Kelurahan / Desa <span className="text-red-600">*</span>
              </label>
              <select
                disabled={!watchedKecId}
                value={watch('kelurahanId')}
                onChange={(e) => {
                  const id = e.target.value;
                  const opt = villages.find((v) => v.id === id);
                  setValue('kelurahanId', id, { shouldValidate: true });
                  setValue('kelurahanNama', opt?.name || '', { shouldValidate: true });
                }}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm disabled:opacity-55"
              >
                <option value="">
                  {!watchedKecId
                    ? '-- Pilih Kecamatan Terlebih Dahulu --'
                    : loadingRegion === 'kel'
                      ? 'Memuat Kelurahan/Desa...'
                      : '-- Pilih Kelurahan / Desa --'}
                </option>
                {villages.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
              {errors.kelurahanId ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.kelurahanId.message}
                </p>
              ) : null}
            </div>

            {/* 12. NIK (16 Digit) */}
            <div>
              <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                <span>
                  12. NIK (16 Digit sesuai KK) <span className="text-red-600">*</span>
                </span>
                <span
                  className={`text-[11px] font-bold ${
                    watchedNik.length === 16 ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  {watchedNik.length}/16 digit
                </span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={16}
                placeholder="3276xxxxxxxxxxxx"
                {...register('nik', {
                  onChange: (e) => {
                    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16);
                  },
                })}
                className="ihi-input w-full rounded-xl px-4 py-3 font-mono text-sm tracking-wider"
              />
              {errors.nik ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.nik.message}
                </p>
              ) : null}
            </div>

            {/* 13. Nama Ibu Kandung */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                13. Nama Ibu Kandung (sesuai KK) <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Masukkan nama ibu kandung sesuai Kartu Keluarga"
                {...register('namaIbuKandung')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.namaIbuKandung ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.namaIbuKandung.message}
                </p>
              ) : null}
            </div>

            {/* 14. Ijazah Terakhir (SD / SMP) */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                14. Ijazah Terakhir (SD / SMP) <span className="text-red-600">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['SD', 'SMP'] as const).map((dip) => {
                  const selected = watch('ijazahTerakhir') === dip;
                  return (
                    <button
                      key={dip}
                      type="button"
                      onClick={() => setValue('ijazahTerakhir', dip, { shouldValidate: true })}
                      className="min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-bold transition-all"
                      style={{
                        backgroundColor: selected ? 'var(--ihi-tab-active-bg)' : 'var(--ihi-input-bg)',
                        color: selected ? 'var(--ihi-tab-active-text)' : 'var(--ihi-input-text)',
                        border: `1px solid ${selected ? 'var(--ihi-accent-gold)' : 'var(--ihi-input-border)'}`,
                      }}
                    >
                      Ijazah {dip}
                    </button>
                  );
                })}
              </div>
              {errors.ijazahTerakhir ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.ijazahTerakhir.message}
                </p>
              ) : null}
            </div>

            {/* 15. Tahun Lulus (1990 - 2026) */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                15. Tahun Lulus (1990 – 2026) <span className="text-red-600">*</span>
              </label>
              <select
                {...register('tahunLulus')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              >
                <option value="">-- Pilih Tahun Lulus --</option>
                {GRADUATION_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              {errors.tahunLulus ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.tahunLulus.message}
                </p>
              ) : null}
            </div>

            {/* 16. Nomor WhatsApp */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                16. Nomor WhatsApp Aktif <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                placeholder="Contoh: 08973301052"
                {...register('nomorWhatsapp')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.nomorWhatsapp ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.nomorWhatsapp.message}
                </p>
              ) : null}
            </div>

            {/* 17. Email */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ihi-input-label)' }}>
                17. Alamat Email Aktif <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                placeholder="contoh@email.com"
                {...register('email')}
                className="ihi-input w-full rounded-xl px-4 py-3 text-sm"
              />
              {errors.email ? (
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ihi-input-error)' }}>
                  {errors.email.message}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        {/* CARD 3: UPLOAD 6 DOKUMEN PERSYARATAN + HOVER PREVIEW OTOMATIS */}
        <section className="ihi-card overflow-hidden rounded-3xl">
          <div className="ihi-header-card flex flex-wrap items-center justify-between gap-2 px-6 py-5">
            <div>
              <h2 className="font-luxury-display text-lg font-bold sm:text-xl">
                Upload Dokumen Persyaratan ({watchedPaket || 'Pilih Jenjang'})
              </h2>
              <p className="mt-0.5 text-xs opacity-80">
                Arahkan kursor (hover) ke file yang sudah diunggah untuk <strong>Preview Otomatis</strong>, atau klik untuk <strong>Lightbox Layar Penuh</strong>.
              </p>
            </div>
            <span
              className="rounded-full px-3 py-1 text-[11px] font-bold"
              style={{
                backgroundColor: 'rgba(201,162,77,0.2)',
                color: 'var(--ihi-header-card-subtext)',
              }}
            >
              Hover Preview &amp; Lightbox Aktif
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 sm:p-8">
            {DOCUMENT_RULES.map((rule) => {
              const required = rule.isRequired(watchedPaket || '');
              const currentFile = documents[rule.key];
              const isUploading = uploadingSlot === rule.key;
              const fieldErr = docErrors[rule.key];
              const isImageOnly = rule.key === 'pasFoto3x4';

              return (
                <div
                  key={rule.key}
                  className="flex flex-col justify-between rounded-2xl border p-4 transition-colors"
                  style={{
                    borderColor: fieldErr ? 'var(--ihi-input-error)' : 'var(--ihi-border-color)',
                    backgroundColor: 'var(--ihi-page-bg)',
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold" style={{ color: 'var(--ihi-text-primary)' }}>
                        {rule.label}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          required
                            ? 'bg-red-100 text-red-700'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {required ? 'Wajib' : 'Opsional'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ihi-text-muted)' }}>
                      {rule.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {currentFile ? (
                      <div className="space-y-2">
                        <DocumentHoverPreview
                          file={currentFile}
                          label={rule.label}
                          onOpenLightbox={() => openLightboxForFile(currentFile.id)}
                        />
                        <div className="flex items-center justify-between gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0B1F3A] underline-offset-2 hover:underline">
                            <Upload className="h-3.5 w-3.5" />
                            Ganti File
                            <input
                              type="file"
                              accept={rule.accept}
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(rule.key, e.target.files?.[0], isImageOnly)
                              }
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setDocuments((prev) => ({ ...prev, [rule.key]: null }))
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        className="flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-4 text-center transition-colors hover:border-[#C9A24D] hover:bg-white/80"
                        style={{ borderColor: 'var(--ihi-input-border)' }}
                      >
                        {isUploading ? (
                          <Loader2 className="h-6 w-6 animate-spin text-[#C9A24D]" />
                        ) : (
                          <FileUp className="h-6 w-6 text-[#9C7624]" />
                        )}
                        <span className="mt-2 text-xs font-bold" style={{ color: 'var(--ihi-text-primary)' }}>
                          {isUploading ? 'Mengunggah file...' : `Klik untuk Upload ${rule.label}`}
                        </span>
                        <span className="mt-0.5 text-[11px]" style={{ color: 'var(--ihi-text-muted)' }}>
                          {rule.acceptHint}
                        </span>
                        <input
                          type="file"
                          accept={rule.accept}
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(rule.key, e.target.files?.[0], isImageOnly)
                          }
                        />
                      </label>
                    )}

                    {fieldErr ? (
                      <p className="flex items-center gap-1 text-xs font-semibold text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {fieldErr}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {uploadAlert ? (
            <div className="mx-6 mb-6 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 sm:mx-8">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{uploadAlert}</span>
            </div>
          ) : null}

          <div className="ihi-footer-card flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#0F9D76]" />
              <span>Data dan dokumen Anda dijaga kerahasiaannya untuk keperluan administrasi PKBM mitra resmi.</span>
            </div>
            <button
              type="submit"
              disabled={submitting || uploadingSlot !== null}
              className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-xl px-8 py-3 text-sm font-bold tracking-wide shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
              style={{
                backgroundColor: 'var(--ihi-primary-btn-bg)',
                color: 'var(--ihi-primary-btn-text)',
              }}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Menyimpan Data...
                </>
              ) : mode === 'edit' ? (
                'Simpan Perubahan Profil & Dokumen'
              ) : (
                'Kirim Pendaftaran Sekarang'
              )}
            </button>
          </div>
        </section>
      </form>

      <DocumentLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </>
  );
}
