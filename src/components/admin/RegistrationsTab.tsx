'use client';

import React, { useMemo, useState } from 'react';
import {
  Clock,
  Download,
  Eye,
  MessageCircle,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { calculateExactAge, formatDateDDMMYYYY } from '@/lib/age';
import { DOCUMENT_RULES } from '@/lib/validation';
import { buildWhatsAppUrl } from '@/lib/tracking';
import { DocumentHoverPreview } from '@/components/preview/DocumentHoverPreview';
import {
  DocumentLightboxModal,
  type LightboxItem,
} from '@/components/preview/DocumentLightboxModal';
import type { RegistrationStatus, StudentRegistration } from '@/types/site';

const STATUS_OPTIONS: RegistrationStatus[] = [
  'Baru',
  'Menunggu Verifikasi',
  'Perlu Revisi',
  'Terverifikasi',
  'Aktif Belajar',
];

export function RegistrationsTab() {
  const { registrations, updateRegistration, deleteRegistration } = useSite();
  const [search, setSearch] = useState('');
  const [filterPaket, setFilterPaket] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selected, setSelected] = useState<StudentRegistration | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<RegistrationStatus>('Menunggu Verifikasi');
  const [savingDetail, setSavingDetail] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return registrations.filter((r) => {
      const matchPaket = filterPaket === 'Semua' || r.jenjangPaket === filterPaket;
      const matchStatus = filterStatus === 'Semua' || r.status === filterStatus;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.namaLengkap.toLowerCase().includes(q) ||
        r.registrationCode.toLowerCase().includes(q) ||
        r.nik.includes(q) ||
        r.nomorWhatsapp.includes(q) ||
        r.email.toLowerCase().includes(q);
      return matchPaket && matchStatus && matchQuery;
    });
  }, [registrations, filterPaket, filterStatus, search]);

  const openDetail = (reg: StudentRegistration) => {
    setSelected(reg);
    setNotesDraft(reg.adminNotes || '');
    setStatusDraft(reg.status);
  };

  const selectedLightboxItems: LightboxItem[] = useMemo(() => {
    if (!selected) return [];
    const list: LightboxItem[] = [];
    if (selected.profilePhoto) {
      list.push({ label: 'Foto Profil (Pas Foto Formal)', file: selected.profilePhoto });
    }
    for (const rule of DOCUMENT_RULES) {
      const file = selected.documents[rule.key];
      if (file) list.push({ label: rule.label, file });
    }
    return list;
  }, [selected]);

  const handleSaveStatus = async () => {
    if (!selected) return;
    setSavingDetail(true);
    try {
      const updated = await updateRegistration(selected.id, {
        status: statusDraft,
        adminNotes: notesDraft,
      });
      setSelected(updated);
    } finally {
      setSavingDetail(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Kode Pendaftaran',
      'Status',
      'Nama Lengkap',
      'Gender',
      'Jenjang Paket',
      'Tempat Lahir',
      'Tanggal Lahir (dd/mm/yyyy)',
      'Umur Real-Time',
      'NIK',
      'Nama Ibu Kandung',
      'Ijazah Terakhir',
      'Tahun Lulus',
      'Alamat Lengkap',
      'Kelurahan',
      'Kecamatan',
      'Kota/Kabupaten',
      'Provinsi',
      'WhatsApp',
      'Email',
    ];
    const rows = filtered.map((r) => [
      r.registrationCode,
      r.status,
      r.namaLengkap,
      r.gender,
      r.jenjangPaket,
      r.tempatLahir,
      formatDateDDMMYYYY(r.tanggalLahir),
      calculateExactAge(r.tanggalLahir).formatted,
      `'${r.nik}`,
      r.namaIbuKandung,
      r.ijazahTerakhir,
      r.tahunLulus,
      r.alamatLengkap,
      r.kelurahanNama,
      r.kecamatanNama,
      r.kotaNama,
      r.provinsiNama,
      r.nomorWhatsapp,
      r.email,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pendaftar-insan-harapan-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, kode, NIK, WA, email..."
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-3.5 pr-9 text-xs text-slate-900 focus:border-[#C9A24D] focus:outline-none"
            />
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
          <select
            value={filterPaket}
            onChange={(e) => setFilterPaket(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700"
          >
            <option value="Semua">Semua Jenjang</option>
            <option value="Paket A">Paket A</option>
            <option value="Paket B">Paket B</option>
            <option value="Paket C">Paket C</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700"
          >
            <option value="Semua">Semua Status</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#14335C] disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {/* List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Tidak ada data pendaftar yang cocok.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3.5">Peserta</th>
                  <th className="px-4 py-3.5">Jenjang</th>
                  <th className="px-4 py-3.5">Umur Real-Time</th>
                  <th className="px-4 py-3.5">Domisili</th>
                  <th className="px-4 py-3.5">Dokumen</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((reg) => {
                  const uploadedCount = Object.values(reg.documents).filter(Boolean).length;
                  return (
                    <tr key={reg.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {reg.profilePhoto ? (
                            <img
                              src={reg.profilePhoto.url}
                              alt={reg.namaLengkap}
                              className="h-9 w-9 rounded-lg object-cover ring-1 ring-slate-200"
                            />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A] text-xs font-bold text-[#F3DC9B]">
                              {reg.namaLengkap.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <div className="font-bold text-slate-900">{reg.namaLengkap}</div>
                            <div className="text-[11px] text-slate-500">
                              {reg.registrationCode} • {reg.nomorWhatsapp}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-[#0B1F3A] px-2.5 py-1 text-[10px] font-bold text-[#F3DC9B]">
                          {reg.jenjangPaket}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-800">
                        {calculateExactAge(reg.tanggalLahir).formatted}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {reg.kotaNama}, {reg.provinsiNama}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-emerald-700">
                        {uploadedCount}/6 berkas
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                          {reg.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openDetail(reg)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#173966]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Detail &amp; Berkas
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Hapus data pendaftar ${reg.namaLengkap}?`)) {
                                void deleteRegistration(reg.id);
                              }
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                            title="Hapus Pendaftar"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detailed Registration & Document Verification Modal (with Automatic Hover Preview + Lightbox) */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#0B1F3A] px-6 py-4 text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C97B]">
                  {selected.registrationCode} • {selected.jenjangPaket}
                </span>
                <h3 className="font-luxury-display text-xl font-bold">{selected.namaLengkap}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* Real-time Age + Profile Photo + Quick WA */}
              <div className="flex flex-col gap-4 rounded-2xl border border-[#E6DFCE] bg-[#FAF9F6] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  {selected.profilePhoto ? (
                    <img
                      src={selected.profilePhoto.url}
                      alt={selected.namaLengkap}
                      onClick={() => setLightboxIdx(0)}
                      className="h-16 w-16 cursor-pointer rounded-xl object-cover ring-2 ring-[#C9A24D]"
                    />
                  ) : null}
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <Clock className="h-3.5 w-3.5" />
                      Umur Real-Time Hari Ini: {calculateExactAge(selected.tanggalLahir).formatted}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      TTL: {selected.tempatLahir}, {formatDateDDMMYYYY(selected.tanggalLahir)} • Gender:{' '}
                      {selected.gender === 'L' ? 'Laki-laki (L)' : 'Perempuan (P)'}
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    selected.nomorWhatsapp,
                    `Halo ${selected.namaLengkap}, kami dari Admin Insan Harapan Indonesia terkait pendaftaran ${selected.registrationCode} (${selected.jenjangPaket}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F9D76] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B7D5E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi via WhatsApp
                </a>
              </div>

              {/* 17 Biodata Grid */}
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  17 Biodata Lengkap Peserta
                </h4>
                <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    ['1. Nama Lengkap', selected.namaLengkap],
                    ['2. Gender', selected.gender === 'L' ? 'L (Laki-laki)' : 'P (Perempuan)'],
                    ['3. Jenjang Paket', selected.jenjangPaket],
                    ['4. Tempat Lahir', selected.tempatLahir],
                    ['5. Tanggal Lahir', formatDateDDMMYYYY(selected.tanggalLahir)],
                    ['6. Umur Real-Time', calculateExactAge(selected.tanggalLahir).formatted],
                    ['7. Alamat Lengkap', selected.alamatLengkap],
                    ['8. Provinsi', selected.provinsiNama],
                    ['9. Kota/Kabupaten', selected.kotaNama],
                    ['10. Kecamatan', selected.kecamatanNama],
                    ['11. Kelurahan/Desa', selected.kelurahanNama],
                    ['12. NIK (16 Digit)', selected.nik],
                    ['13. Nama Ibu Kandung', selected.namaIbuKandung],
                    ['14. Ijazah Terakhir', selected.ijazahTerakhir],
                    ['15. Tahun Lulus', selected.tahunLulus],
                    ['16. Nomor WhatsApp', selected.nomorWhatsapp],
                    ['17. Email', selected.email],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-slate-200 p-3">
                      <div className="text-[10px] font-bold uppercase text-slate-400">{k}</div>
                      <div className="mt-0.5 font-semibold text-slate-900">{v || '-'}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Uploaded Documents with Automatic Hover Preview & Click Lightbox */}
              <div>
                <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Dokumen Persyaratan (Arahkan Kursor untuk Hover Preview Otomatis • Klik untuk Lightbox)
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selected.profilePhoto ? (
                    <DocumentHoverPreview
                      file={selected.profilePhoto}
                      label="Foto Profil (Pas Foto Formal)"
                      onOpenLightbox={() => {
                        const idx = selectedLightboxItems.findIndex(
                          (item) => item.file.id === selected.profilePhoto?.id
                        );
                        if (idx >= 0) setLightboxIdx(idx);
                      }}
                    />
                  ) : null}
                  {DOCUMENT_RULES.map((rule) => {
                    const file = selected.documents[rule.key];
                    if (!file) {
                      return (
                        <div
                          key={rule.key}
                          className="flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-400"
                        >
                          <span className="font-semibold">{rule.label}</span>
                          <span>Belum diunggah</span>
                        </div>
                      );
                    }
                    return (
                      <DocumentHoverPreview
                        key={rule.key}
                        file={file}
                        label={rule.label}
                        onOpenLightbox={() => {
                          const idx = selectedLightboxItems.findIndex(
                            (item) => item.file.id === file.id
                          );
                          if (idx >= 0) setLightboxIdx(idx);
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Admin Verification Controls */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Verifikasi &amp; Catatan Admin
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Status Verifikasi
                    </label>
                    <select
                      value={statusDraft}
                      onChange={(e) => setStatusDraft(e.target.value as RegistrationStatus)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Catatan untuk Peserta (tampil di Portal Siswa)
                    </label>
                    <input
                      type="text"
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Contoh: Berkas lengkap, silakan lanjut pembayaran..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveStatus}
                    disabled={savingDetail}
                    className="rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-xs font-bold text-[#F3DC9B] hover:bg-[#173966]"
                  >
                    {savingDetail ? 'Menyimpan...' : 'Simpan Status & Catatan'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <DocumentLightboxModal
        items={selectedLightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
