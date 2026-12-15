import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { DEFAULT_ARTICLES, DEFAULT_SITE_CONFIG } from '../src/data/defaultConfig';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_INITIAL_EMAIL || 'admin@insanharapan.com').toLowerCase();
  const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'InsanHarapan2026!';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'Admin Insan Harapan Indonesia',
      passwordHash,
    },
  });

  await prisma.siteConfigRecord.upsert({
    where: { id: 'main' },
    update: {},
    create: {
      id: 'main',
      payload: JSON.stringify(DEFAULT_SITE_CONFIG),
    },
  });

  for (const art of DEFAULT_ARTICLES) {
    await prisma.articleRecord.upsert({
      where: { slug: art.slug },
      update: {},
      create: {
        id: art.id,
        title: art.title,
        slug: art.slug,
        category: art.category,
        excerpt: art.excerpt,
        contentHtml: art.contentHtml,
        coverImage: art.coverImage,
        coverAlt: art.coverAlt,
        author: art.author,
        status: art.status,
        publishedAt: art.publishedAt,
        metaTitle: art.metaTitle,
        metaDescription: art.metaDescription,
      },
    });
  }

  console.log(`Seed completed. Admin: ${adminEmail}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
