import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import type { StudentRegistration } from '@/types/site';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const existing = await prisma.registrationRecord.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Data pendaftaran tidak ditemukan' }, { status: 404 });
    }

    const patch = (await req.json()) as Partial<StudentRegistration>;
    const current = JSON.parse(existing.payload) as StudentRegistration;
    const isAdmin = Boolean(await verifyAdminSession());

    // Only admin can modify verification status or adminNotes
    const safePatch: Partial<StudentRegistration> = { ...patch };
    if (!isAdmin) {
      delete safePatch.status;
      delete safePatch.adminNotes;
    }

    const updated: StudentRegistration = {
      ...current,
      ...safePatch,
      id: current.id,
      registrationCode: current.registrationCode,
      updatedAt: new Date().toISOString(),
    };

    await prisma.registrationRecord.update({
      where: { id },
      data: {
        namaLengkap: updated.namaLengkap,
        gender: updated.gender,
        jenjangPaket: updated.jenjangPaket,
        tempatLahir: updated.tempatLahir,
        tanggalLahir: updated.tanggalLahir,
        nik: updated.nik,
        nomorWhatsapp: updated.nomorWhatsapp,
        email: updated.email,
        provinsiNama: updated.provinsiNama,
        kotaNama: updated.kotaNama,
        status: updated.status,
        adminNotes: updated.adminNotes,
        payload: JSON.stringify(updated),
      },
    });

    return NextResponse.json({ registration: updated });
  } catch (err) {
    console.error('Update registration error:', err);
    return NextResponse.json({ error: 'Gagal memperbarui data peserta' }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    await prisma.registrationRecord.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Data tidak ditemukan' }, { status: 404 });
  }
}
