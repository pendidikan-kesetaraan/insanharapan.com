import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { registrationSchema, validateRequiredDocuments } from '@/lib/validation';
import type { StudentRegistration } from '@/types/site';

function generateCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(1000, 9999);
  return `IHI-${year}-${suffix}`;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const lookup = url.searchParams.get('lookup');
  const dob = url.searchParams.get('dob');

  // Student Portal lookup by registration code or 16-digit NIK
  if (lookup) {
    const clean = lookup.trim();
    const record = await prisma.registrationRecord.findFirst({
      where: {
        OR: [
          { registrationCode: clean.toUpperCase() },
          { nik: clean },
        ],
      },
    });
    if (!record) {
      return NextResponse.json({ registration: null });
    }
    if (dob && record.tanggalLahir !== dob) {
      return NextResponse.json({ registration: null });
    }
    return NextResponse.json({
      registration: JSON.parse(record.payload) as StudentRegistration,
    });
  }

  // Admin full list
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ registrations: [] });
  }

  const rows = await prisma.registrationRecord.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({
    registrations: rows.map((r) => JSON.parse(r.payload) as StudentRegistration),
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Omit<
      StudentRegistration,
      'id' | 'registrationCode' | 'status' | 'adminNotes' | 'createdAt' | 'updatedAt'
    >;

    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Data pendaftaran tidak valid' },
        { status: 400 }
      );
    }

    const docErrs = validateRequiredDocuments(parsed.data.jenjangPaket, body.documents);
    if (Object.keys(docErrs).length > 0) {
      return NextResponse.json(
        { error: Object.values(docErrs)[0] || 'Dokumen persyaratan wajib belum lengkap' },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const id = `reg_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const registrationCode = generateCode();

    const registration: StudentRegistration = {
      ...parsed.data,
      profilePhoto: body.profilePhoto || null,
      documents: body.documents,
      id,
      registrationCode,
      status: 'Menunggu Verifikasi',
      adminNotes: '',
      createdAt: now,
      updatedAt: now,
    };

    await prisma.registrationRecord.create({
      data: {
        id,
        registrationCode,
        namaLengkap: registration.namaLengkap,
        gender: registration.gender,
        jenjangPaket: registration.jenjangPaket,
        tempatLahir: registration.tempatLahir,
        tanggalLahir: registration.tanggalLahir,
        nik: registration.nik,
        nomorWhatsapp: registration.nomorWhatsapp,
        email: registration.email,
        provinsiNama: registration.provinsiNama,
        kotaNama: registration.kotaNama,
        status: registration.status,
        adminNotes: registration.adminNotes,
        payload: JSON.stringify(registration),
      },
    });

    return NextResponse.json({ registration }, { status: 201 });
  } catch (err) {
    console.error('Create registration error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan pendaftaran' }, { status: 500 });
  }
}
