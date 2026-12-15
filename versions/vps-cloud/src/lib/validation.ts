import { z } from 'zod';
import { calculateExactAge } from './age';
import type { DocumentFieldKey, PaketLevel, UploadedFileRef } from '@/types/site';

export const GRADUATION_YEARS: string[] = Array.from({ length: 2026 - 1990 + 1 }, (_, i) =>
  String(2026 - i)
);

export const registrationSchema = z.object({
  namaLengkap: z.string().trim().min(3, 'Nama lengkap minimal 3 karakter'),
  gender: z.enum(['L', 'P'], {
    errorMap: () => ({ message: 'Pilih Gender (L / P)' }),
  }),
  jenjangPaket: z.enum(['Paket A', 'Paket B', 'Paket C'], {
    errorMap: () => ({ message: 'Pilih Jenjang Paket (Paket A / B / C)' }),
  }),
  tempatLahir: z.string().trim().min(2, 'Tempat lahir wajib diisi'),
  tanggalLahir: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal lahir wajib diisi (format dd/mm/yyyy)')
    .refine((val) => calculateExactAge(val).isValid, {
      message: 'Tanggal lahir tidak valid atau melebihi hari ini',
    }),
  alamatLengkap: z
    .string()
    .trim()
    .min(5, 'Alamat lengkap (Nomor rumah / Jalan / Komplek) wajib diisi'),
  provinsiId: z.string().min(1, 'Provinsi wajib dipilih'),
  provinsiNama: z.string().min(1, 'Provinsi wajib dipilih'),
  kotaId: z.string().min(1, 'Kota/Kabupaten wajib dipilih'),
  kotaNama: z.string().min(1, 'Kota/Kabupaten wajib dipilih'),
  kecamatanId: z.string().min(1, 'Kecamatan wajib dipilih'),
  kecamatanNama: z.string().min(1, 'Kecamatan wajib dipilih'),
  kelurahanId: z.string().min(1, 'Kelurahan/Desa wajib dipilih'),
  kelurahanNama: z.string().min(1, 'Kelurahan/Desa wajib dipilih'),
  nik: z
    .string()
    .trim()
    .regex(/^\d{16}$/, 'NIK wajib tepat 16 digit angka sesuai Kartu Keluarga'),
  namaIbuKandung: z.string().trim().min(2, 'Nama ibu kandung wajib diisi sesuai KK'),
  ijazahTerakhir: z.enum(['SD', 'SMP'], {
    errorMap: () => ({ message: 'Pilih Ijazah Terakhir (SD / SMP)' }),
  }),
  tahunLulus: z
    .string()
    .refine((v) => GRADUATION_YEARS.includes(v), {
      message: 'Pilih Tahun Lulus antara 1990 – 2026',
    }),
  nomorWhatsapp: z
    .string()
    .trim()
    .regex(/^(\+?62|0)8[1-9][0-9]{6,11}$/, 'Masukkan Nomor WhatsApp Indonesia yang valid (contoh: 08973301052)'),
  email: z.string().trim().email('Masukkan alamat Email yang valid'),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export interface DocumentRule {
  key: DocumentFieldKey;
  label: string;
  description: string;
  accept: string;
  acceptHint: string;
  isRequired: (paket: PaketLevel | '') => boolean;
}

export const DOCUMENT_RULES: DocumentRule[] = [
  {
    key: 'akteKelahiran',
    label: 'Akte Kelahiran',
    description: 'Scan atau foto jelas Akte Kelahiran asli',
    accept: 'image/jpeg,image/png,image/webp,application/pdf',
    acceptHint: 'JPG, PNG, WEBP, atau PDF (Maks 10MB)',
    isRequired: () => true,
  },
  {
    key: 'kartuKeluarga',
    label: 'Kartu Keluarga (KK)',
    description: 'Scan atau foto jelas Kartu Keluarga terbaru',
    accept: 'image/jpeg,image/png,image/webp,application/pdf',
    acceptHint: 'JPG, PNG, WEBP, atau PDF (Maks 10MB)',
    isRequired: () => true,
  },
  {
    key: 'ijazahSD',
    label: 'Ijazah SD',
    description: 'Otomatis WAJIB jika memilih jenjang Paket B atau Paket C',
    accept: 'image/jpeg,image/png,image/webp,application/pdf',
    acceptHint: 'JPG, PNG, WEBP, atau PDF (Maks 10MB)',
    isRequired: (paket) => paket === 'Paket B' || paket === 'Paket C',
  },
  {
    key: 'ijazahSMP',
    label: 'Ijazah SMP',
    description: 'Otomatis WAJIB jika memilih jenjang Paket C',
    accept: 'image/jpeg,image/png,image/webp,application/pdf',
    acceptHint: 'JPG, PNG, WEBP, atau PDF (Maks 10MB)',
    isRequired: (paket) => paket === 'Paket C',
  },
  {
    key: 'pasFoto3x4',
    label: 'Pas Foto 3x4',
    description: 'Pas foto formal latar polos ukuran 3x4 (Wajib)',
    accept: 'image/jpeg,image/png,image/webp',
    acceptHint: 'JPG, PNG, atau WEBP (Maks 5MB)',
    isRequired: () => true,
  },
  {
    key: 'buktiPembayaran',
    label: 'Bukti Pembayaran',
    description: 'Unggah bukti transfer biaya pendidikan (bisa dilengkapi menyusul di Portal Siswa)',
    accept: 'image/jpeg,image/png,image/webp,application/pdf',
    acceptHint: 'JPG, PNG, WEBP, atau PDF (Maks 10MB)',
    isRequired: () => false,
  },
];

export function validateRequiredDocuments(
  paket: PaketLevel | '',
  documents: Record<DocumentFieldKey, UploadedFileRef | null>
): Partial<Record<DocumentFieldKey, string>> {
  const errors: Partial<Record<DocumentFieldKey, string>> = {};
  for (const rule of DOCUMENT_RULES) {
    if (rule.isRequired(paket) && !documents[rule.key]) {
      if (rule.key === 'ijazahSD') {
        errors[rule.key] = `Ijazah SD wajib diunggah untuk pendaftar ${paket}`;
      } else if (rule.key === 'ijazahSMP') {
        errors[rule.key] = 'Ijazah SMP wajib diunggah untuk pendaftar Paket C';
      } else {
        errors[rule.key] = `${rule.label} wajib diunggah`;
      }
    }
  }
  return errors;
}

export const ALLOWED_UPLOAD_MIMES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
];

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10MB
