import type { Metadata } from 'next';
import Script from 'next/script';
import { DEFAULT_SITE_CONFIG } from '@/data/defaultConfig';
import { SiteProvider } from '@/context/SiteContext';
import './globals.css';

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Lora:wght@500;600;700&family=Montserrat:wght@500;600;700;800&family=Nunito+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap';

export const metadata: Metadata = {
  title: DEFAULT_SITE_CONFIG.seo.metaTitle,
  description: DEFAULT_SITE_CONFIG.seo.metaDescription,
  keywords: [
    'Insan Harapan Indonesia',
    'Kejar Paket A',
    'Kejar Paket B',
    'Kejar Paket C',
    'Sekolah Paket Online',
    'Pendidikan Kesetaraan Online',
    'Ijazah Setara SMA',
    'PKBM Depok',
  ],
  openGraph: {
    title: DEFAULT_SITE_CONFIG.seo.metaTitle,
    description: DEFAULT_SITE_CONFIG.seo.metaDescription,
    type: 'website',
    locale: 'id_ID',
    siteName: 'Insan Harapan Indonesia',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SITE_CONFIG.seo.metaTitle,
    description: DEFAULT_SITE_CONFIG.seo.metaDescription,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Insan Harapan Indonesia',
  description: DEFAULT_SITE_CONFIG.footer.shortDescription,
  telephone: '+628973301052',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kel. Rangkapan Jaya, Kec. Sawangan',
    addressLocality: 'Kota Depok',
    addressRegion: 'Jawa Barat',
    addressCountry: 'ID',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Program Belajar Online Kejar Paket A, B, dan C',
    itemListElement: DEFAULT_SITE_CONFIG.programs.items.map((item) => ({
      '@type': 'Course',
      name: item.title,
      description: item.description,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'Insan Harapan Indonesia',
      },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#C9A24D]/30">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
        {metaPixelId ? (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
          </Script>
        ) : null}
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
