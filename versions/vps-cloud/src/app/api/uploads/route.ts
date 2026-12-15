import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { saveUploadedFileToDisk } from '@/lib/fileStorage';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get('category') || 'media';

  const rows = await prisma.uploadedFileRecord.findMany({
    where: { category },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({
    media: rows.map((r) => ({
      id: r.id,
      name: r.origName,
      url: `/api/files/${r.id}`,
      mimeType: r.mimeType,
      size: r.size,
      alt: r.alt || r.origName,
      createdAt: r.createdAt.toISOString(),
    })),
  });
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const category = String(formData.get('category') || 'document');

    if (category === 'media') {
      const session = await verifyAdminSession();
      if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 });
    }

    const stored = await saveUploadedFileToDisk(file);
    const record = await prisma.uploadedFileRecord.create({
      data: {
        storedName: stored.storedName,
        origName: stored.origName,
        mimeType: stored.mimeType,
        size: stored.size,
        category: category === 'media' ? 'media' : 'document',
        alt: stored.origName.replace(/\.[^.]+$/, ''),
      },
    });

    return NextResponse.json(
      {
        file: {
          id: record.id,
          name: record.origName,
          mimeType: record.mimeType,
          size: record.size,
          url: `/api/files/${record.id}`,
          uploadedAt: record.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal mengunggah file' },
      { status: 400 }
    );
  }
}
