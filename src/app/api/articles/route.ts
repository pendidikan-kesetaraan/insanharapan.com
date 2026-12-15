import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/auth';
import { DEFAULT_ARTICLES } from '@/data/defaultConfig';
import type { Article } from '@/types/site';

export async function GET() {
  try {
    const rows = await prisma.articleRecord.findMany({
      orderBy: { publishedAt: 'desc' },
    });
    if (rows.length === 0) {
      return NextResponse.json({ articles: DEFAULT_ARTICLES });
    }
    const articles: Article[] = rows.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      category: r.category,
      excerpt: r.excerpt,
      contentHtml: r.contentHtml,
      coverImage: r.coverImage,
      coverAlt: r.coverAlt,
      author: r.author,
      status: r.status === 'draft' ? 'draft' : 'published',
      publishedAt: r.publishedAt,
      metaTitle: r.metaTitle,
      metaDescription: r.metaDescription,
    }));
    return NextResponse.json({ articles });
  } catch {
    return NextResponse.json({ articles: DEFAULT_ARTICLES });
  }
}

export async function POST(req: Request) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Article;
    const saved = await prisma.articleRecord.upsert({
      where: { id: body.id },
      update: {
        title: body.title,
        slug: body.slug,
        category: body.category,
        excerpt: body.excerpt,
        contentHtml: body.contentHtml,
        coverImage: body.coverImage,
        coverAlt: body.coverAlt,
        author: body.author,
        status: body.status,
        publishedAt: body.publishedAt,
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
      },
      create: {
        id: body.id,
        title: body.title,
        slug: body.slug,
        category: body.category,
        excerpt: body.excerpt,
        contentHtml: body.contentHtml,
        coverImage: body.coverImage,
        coverAlt: body.coverAlt,
        author: body.author,
        status: body.status,
        publishedAt: body.publishedAt,
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
      },
    });
    return NextResponse.json({ article: saved });
  } catch (err) {
    console.error('Save article error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan artikel' }, { status: 500 });
  }
}
