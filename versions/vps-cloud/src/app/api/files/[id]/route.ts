import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { deleteUploadedFileFromDisk, readUploadedFileFromDisk } from '@/lib/fileStorage';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const record = await prisma.uploadedFileRecord.findUnique({ where: { id } });
  if (!record) {
    return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 404 });
  }

  const buffer = await readUploadedFileFromDisk(record.storedName);
  if (!buffer) {
    return NextResponse.json({ error: 'Berkas fisik tidak ditemukan di server' }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': record.mimeType,
      'Content-Disposition': `inline; filename="${encodeURIComponent(record.origName)}"`,
      'Cache-Control': 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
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
  const record = await prisma.uploadedFileRecord.findUnique({ where: { id } });
  if (!record) {
    return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 404 });
  }
  await deleteUploadedFileFromDisk(record.storedName);
  await prisma.uploadedFileRecord.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
