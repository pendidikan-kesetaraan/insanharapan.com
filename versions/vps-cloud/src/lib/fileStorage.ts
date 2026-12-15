import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const ALLOWED_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
]);

const MAX_BYTES = 15 * 1024 * 1024; // 15MB

export function getUploadDir(): string {
  const configured = process.env.UPLOAD_DIR || './storage/uploads';
  return path.isAbsolute(configured) ? configured : path.join(process.cwd(), configured);
}

export async function saveUploadedFileToDisk(file: File): Promise<{
  storedName: string;
  origName: string;
  mimeType: string;
  size: number;
}> {
  if (!ALLOWED_MIMES.has(file.type)) {
    throw new Error('Format file tidak diizinkan. Gunakan JPG, PNG, WEBP, SVG, atau PDF.');
  }
  if (file.size > MAX_BYTES) {
    throw new Error('Ukuran file terlalu besar (maksimal 15MB).');
  }

  const uploadDir = getUploadDir();
  await fs.mkdir(uploadDir, { recursive: true });

  const ext = path.extname(file.name).toLowerCase().replace(/[^a-z0-9.]/g, '') || '.bin';
  const storedName = `${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`;
  const fullPath = path.join(uploadDir, storedName);

  const arrayBuffer = await file.arrayBuffer();
  await fs.writeFile(fullPath, Buffer.from(arrayBuffer));

  return {
    storedName,
    origName: file.name,
    mimeType: file.type,
    size: file.size,
  };
}

export async function readUploadedFileFromDisk(storedName: string): Promise<Buffer | null> {
  // Prevent directory traversal
  const safeName = path.basename(storedName);
  const fullPath = path.join(getUploadDir(), safeName);
  try {
    return await fs.readFile(fullPath);
  } catch {
    return null;
  }
}

export async function deleteUploadedFileFromDisk(storedName: string): Promise<void> {
  const safeName = path.basename(storedName);
  const fullPath = path.join(getUploadDir(), safeName);
  try {
    await fs.unlink(fullPath);
  } catch {
    // ignore missing file
  }
}
