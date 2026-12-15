import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { DEFAULT_SITE_CONFIG } from '@/data/defaultConfig';
import type { SiteConfig } from '@/types/site';

function mergeWithDefault(raw?: Partial<SiteConfig> | null): SiteConfig {
  if (!raw) return DEFAULT_SITE_CONFIG;
  const mergedQris = { ...DEFAULT_SITE_CONFIG.qris, ...(raw.qris || {}) };
  if (mergedQris.nmid === 'ID1026000000000 (Atur di Dashboard Admin)') {
    mergedQris.nmid = DEFAULT_SITE_CONFIG.qris.nmid;
  }
  return {
    ...DEFAULT_SITE_CONFIG,
    ...raw,
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...(raw.theme || {}) },
    fonts: { ...DEFAULT_SITE_CONFIG.fonts, ...(raw.fonts || {}) },
    header: { ...DEFAULT_SITE_CONFIG.header, ...(raw.header || {}) },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(raw.hero || {}) },
    about: { ...DEFAULT_SITE_CONFIG.about, ...(raw.about || {}) },
    programs: { ...DEFAULT_SITE_CONFIG.programs, ...(raw.programs || {}) },
    requirements: { ...DEFAULT_SITE_CONFIG.requirements, ...(raw.requirements || {}) },
    facilities: { ...DEFAULT_SITE_CONFIG.facilities, ...(raw.facilities || {}) },
    testimonials: { ...DEFAULT_SITE_CONFIG.testimonials, ...(raw.testimonials || {}) },
    pricing: { ...DEFAULT_SITE_CONFIG.pricing, ...(raw.pricing || {}) },
    qris: mergedQris,
    articlesSection: { ...DEFAULT_SITE_CONFIG.articlesSection, ...(raw.articlesSection || {}) },
    faq: { ...DEFAULT_SITE_CONFIG.faq, ...(raw.faq || {}) },
    legal: { ...DEFAULT_SITE_CONFIG.legal, ...(raw.legal || {}) },
    footer: { ...DEFAULT_SITE_CONFIG.footer, ...(raw.footer || {}) },
    seo: { ...DEFAULT_SITE_CONFIG.seo, ...(raw.seo || {}) },
    sectionVisibility: {
      ...DEFAULT_SITE_CONFIG.sectionVisibility,
      ...(raw.sectionVisibility || {}),
    },
    sectionOrder: (() => {
      if (!raw.sectionOrder || raw.sectionOrder.length === 0) {
        return DEFAULT_SITE_CONFIG.sectionOrder;
      }
      const order = [...raw.sectionOrder];
      for (const key of DEFAULT_SITE_CONFIG.sectionOrder) {
        if (!order.includes(key)) {
          const pricingIdx = order.indexOf('pricing');
          if (key === 'qris' && pricingIdx >= 0) {
            order.splice(pricingIdx + 1, 0, key);
          } else {
            order.push(key);
          }
        }
      }
      return order;
    })(),
  };
}

export async function GET() {
  try {
    const record = await prisma.siteConfigRecord.findUnique({ where: { id: 'main' } });
    if (!record) {
      return NextResponse.json({ config: DEFAULT_SITE_CONFIG });
    }
    const parsed = JSON.parse(record.payload) as Partial<SiteConfig>;
    return NextResponse.json({ config: mergeWithDefault(parsed) });
  } catch {
    return NextResponse.json({ config: DEFAULT_SITE_CONFIG });
  }
}

export async function PUT(req: Request) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<SiteConfig>;
    const next: SiteConfig = {
      ...mergeWithDefault(body),
      updatedAt: new Date().toISOString(),
    };
    await prisma.siteConfigRecord.upsert({
      where: { id: 'main' },
      update: { payload: JSON.stringify(next) },
      create: { id: 'main', payload: JSON.stringify(next) },
    });
    return NextResponse.json({ config: next });
  } catch (err) {
    console.error('Config update error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan konfigurasi' }, { status: 500 });
  }
}
