import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await verifyAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session,
  });
}
