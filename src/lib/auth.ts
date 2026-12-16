import { cookies, headers } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';

const COOKIE_NAME = 'ihi_admin_token';

function getSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    'insan-harapan-indonesia-dev-secret-change-in-production-2026';
  return new TextEncoder().encode(secret);
}

export async function ensureInitialAdmin(): Promise<void> {
  const count = await prisma.adminUser.count();
  if (count > 0) return;
  const email = (process.env.ADMIN_INITIAL_EMAIL || 'admin@insanharapan.com').toLowerCase();
  const password = process.env.ADMIN_INITIAL_PASSWORD || 'InsanHarapan2026!';
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.adminUser.create({
    data: {
      email,
      name: 'Admin Insan Harapan Indonesia',
      passwordHash,
    },
  });
}

export async function signAdminToken(payload: { sub: string; email: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecretKey());
}

export async function verifyAdminSession(): Promise<{ sub: string; email: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, getSecretKey());
    if (typeof payload.sub === 'string' && typeof payload.email === 'string') {
      return { sub: payload.sub, email: payload.email };
    }
    return null;
  } catch {
    return null;
  }
}

export async function setAdminCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  const hdrs = await headers();
  const forwardedProto = hdrs.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  const mode = (process.env.COOKIE_SECURE || 'auto').toLowerCase();
  const isSecure =
    mode === 'true'
      ? true
      : mode === 'false'
        ? false
        : forwardedProto === 'https';

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
