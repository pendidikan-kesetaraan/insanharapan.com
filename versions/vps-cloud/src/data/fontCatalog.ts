export type AllFontFamily =
  | 'Playfair Display'
  | 'Cormorant Garamond'
  | 'Lora'
  | 'Merriweather'
  | 'Libre Baskerville'
  | 'Cinzel'
  | 'Plus Jakarta Sans'
  | 'Inter'
  | 'Poppins'
  | 'Montserrat'
  | 'DM Sans'
  | 'Nunito Sans'
  | 'Manrope'
  | 'Outfit';

export type ElementFontChoice = 'inherit' | AllFontFamily;

export interface FontCatalogItem {
  value: AllFontFamily;
  category: 'Serif Luxury & Editorial' | 'Sans-Serif Modern & Bersih';
  tag: string;
  stack: string;
}

export const GOOGLE_FONTS_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&family=Lora:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&family=Merriweather:wght@400;700&family=Montserrat:wght@500;600;700;800&family=Nunito+Sans:wght@400;600;700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap';

export const FONT_CATALOG: FontCatalogItem[] = [
  {
    value: 'Playfair Display',
    category: 'Serif Luxury & Editorial',
    tag: 'Luxury Editorial Serif (Signature)',
    stack: "'Playfair Display', Georgia, serif",
  },
  {
    value: 'Cormorant Garamond',
    category: 'Serif Luxury & Editorial',
    tag: 'High-Prestige Classical Serif',
    stack: "'Cormorant Garamond', Georgia, serif",
  },
  {
    value: 'Lora',
    category: 'Serif Luxury & Editorial',
    tag: 'Warm Academic & Article Serif',
    stack: "'Lora', Georgia, serif",
  },
  {
    value: 'Merriweather',
    category: 'Serif Luxury & Editorial',
    tag: 'High-Readability Editorial Serif',
    stack: "'Merriweather', Georgia, serif",
  },
  {
    value: 'Libre Baskerville',
    category: 'Serif Luxury & Editorial',
    tag: 'Formal Literature Book Serif',
    stack: "'Libre Baskerville', Georgia, serif",
  },
  {
    value: 'Cinzel',
    category: 'Serif Luxury & Editorial',
    tag: 'Royal Monumental Display Serif',
    stack: "'Cinzel', Georgia, serif",
  },
  {
    value: 'Plus Jakarta Sans',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Modern Geometric UI (Default)',
    stack: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  {
    value: 'Inter',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Crisp High-Legibility Screen Sans',
    stack: "'Inter', system-ui, sans-serif",
  },
  {
    value: 'Poppins',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Friendly Contemporary Geometric',
    stack: "'Poppins', system-ui, sans-serif",
  },
  {
    value: 'Montserrat',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Bold Executive Headline Sans',
    stack: "'Montserrat', system-ui, sans-serif",
  },
  {
    value: 'DM Sans',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Clean Minimalist Editorial Sans',
    stack: "'DM Sans', system-ui, sans-serif",
  },
  {
    value: 'Nunito Sans',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Warm Humanist Educational Sans',
    stack: "'Nunito Sans', system-ui, sans-serif",
  },
  {
    value: 'Manrope',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Precision Modern Architectural Sans',
    stack: "'Manrope', system-ui, sans-serif",
  },
  {
    value: 'Outfit',
    category: 'Sans-Serif Modern & Bersih',
    tag: 'Sleek Luxury Geometric Sans',
    stack: "'Outfit', system-ui, sans-serif",
  },
];

export const FONT_STACK_MAP: Record<AllFontFamily, string> = FONT_CATALOG.reduce(
  (acc, item) => {
    acc[item.value] = item.stack;
    return acc;
  },
  {} as Record<AllFontFamily, string>
);

export type ElementFontKey =
  // 1. Header / Navbar
  | 'headerBrand'
  | 'headerSubtitle'
  | 'headerMenu'
  | 'headerCta'
  // 2. Hero Section
  | 'heroEyebrow'
  | 'heroHeadline'
  | 'heroSubheadline'
  | 'heroCta'
  | 'heroTrust'
  | 'heroCardTitle'
  | 'heroCardBody'
  // 3. Siapa Kami (About)
  | 'aboutEyebrow'
  | 'aboutHeading'
  | 'aboutBody'
  | 'aboutCardTitle'
  | 'aboutCardBody'
  // 4. Program Pilihan
  | 'programsEyebrow'
  | 'programsHeading'
  | 'programsIntro'
  | 'programsCardTitle'
  | 'programsCardBody'
  | 'programsCardCta'
  // 5. Persyaratan (Tabs)
  | 'requirementsHeading'
  | 'requirementsTab'
  | 'requirementsCardTitle'
  | 'requirementsBody'
  // 6. Fasilitas
  | 'facilitiesHeading'
  | 'facilitiesCardTitle'
  | 'facilitiesCardBody'
  // 7. Testimoni
  | 'testimonialsHeading'
  | 'testimonialsQuote'
  | 'testimonialsAuthor'
  // 8. Biaya Investasi
  | 'pricingHeading'
  | 'pricingAmount'
  | 'pricingBody'
  | 'pricingCta'
  // 9. Panduan Pembayaran QRIS
  | 'qrisHeading'
  | 'qrisBody'
  // 10. Artikel & Blog Edukasi
  | 'articlesSectionHeading'
  | 'articleTitle'
  | 'articleExcerpt'
  | 'articleContentHeading'
  | 'articleContentBody'
  // 11. FAQ
  | 'faqHeading'
  | 'faqQuestion'
  | 'faqAnswer'
  // 12. Formulir Pendaftaran & Portal Siswa
  | 'formHeading'
  | 'formLabel'
  | 'formInput'
  // 13. Halaman Legal
  | 'legalHeading'
  | 'legalBody'
  // 14. Footer & Floating WA
  | 'footerBannerHeading'
  | 'footerBannerBody'
  | 'footerHeading'
  | 'footerBody';

export type ElementFonts = Record<ElementFontKey, ElementFontChoice>;

export interface FontSlotDefinition {
  key: ElementFontKey;
  label: string;
  cssVar: string;
  fallbackRole: 'display' | 'sans';
}

export interface FontSlotGroup {
  id: string;
  title: string;
  subtitle: string;
  previewTarget?: 'home' | 'articles' | 'article-detail' | 'daftar' | 'legal';
  previewSectionId?: string;
  slots: FontSlotDefinition[];
}

export const FONT_SLOT_GROUPS: FontSlotGroup[] = [
  {
    id: 'font-header',
    title: '1. Header / Navbar & Menu Navigasi',
    subtitle: 'Judul brand header, sub-judul header, item menu navigasi, dan tombol CTA atas',
    previewTarget: 'home',
    previewSectionId: 'beranda',
    slots: [
      { key: 'headerBrand', label: 'Judul Utama Header (Brand Title)', cssVar: '--ihi-font-header-brand', fallbackRole: 'display' },
      { key: 'headerSubtitle', label: 'Sub-judul Brand Header', cssVar: '--ihi-font-header-subtitle', fallbackRole: 'sans' },
      { key: 'headerMenu', label: 'Item Menu Navigasi (Desktop & Mobile)', cssVar: '--ihi-font-header-menu', fallbackRole: 'sans' },
      { key: 'headerCta', label: 'Tombol Portal Siswa & CTA Daftar Header', cssVar: '--ihi-font-header-cta', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-hero',
    title: '2. Hero Section (Above The Fold)',
    subtitle: 'Eyebrow, badge, headline utama H1, sub-headline, dual CTA, trust bar & kartu kaca Hero',
    previewTarget: 'home',
    previewSectionId: 'beranda',
    slots: [
      { key: 'heroEyebrow', label: 'Eyebrow & Trust Badge Hero', cssVar: '--ihi-font-hero-eyebrow', fallbackRole: 'sans' },
      { key: 'heroHeadline', label: 'Headline Utama (H1) Hero', cssVar: '--ihi-font-hero-headline', fallbackRole: 'display' },
      { key: 'heroSubheadline', label: 'Sub-headline Deskripsi Hero', cssVar: '--ihi-font-hero-subheadline', fallbackRole: 'sans' },
      { key: 'heroCta', label: 'Tombol CTA Hero (WA & Daftar)', cssVar: '--ihi-font-hero-cta', fallbackRole: 'sans' },
      { key: 'heroTrust', label: 'Poin Keunggulan Trust Bar Hero', cssVar: '--ihi-font-hero-trust', fallbackRole: 'sans' },
      { key: 'heroCardTitle', label: 'Judul & Angka Statistik Kartu Kaca Hero', cssVar: '--ihi-font-hero-card-title', fallbackRole: 'display' },
      { key: 'heroCardBody', label: 'Subteks & Label Overlay Kartu Kaca Hero', cssVar: '--ihi-font-hero-card-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-about',
    title: '3. Section "Siapa Kami" (Tentang)',
    subtitle: 'Eyebrow, judul Siapa Kami, paragraf cerita, kartu foto & 3 kartu pilar',
    previewTarget: 'home',
    previewSectionId: 'tentang',
    slots: [
      { key: 'aboutEyebrow', label: 'Eyebrow Section Siapa Kami', cssVar: '--ihi-font-about-eyebrow', fallbackRole: 'sans' },
      { key: 'aboutHeading', label: 'Judul Section "Siapa Kami"', cssVar: '--ihi-font-about-heading', fallbackRole: 'display' },
      { key: 'aboutBody', label: 'Paragraf Penjelasan Siapa Kami', cssVar: '--ihi-font-about-body', fallbackRole: 'sans' },
      { key: 'aboutCardTitle', label: 'Header Card Visual & Judul 3 Pilar', cssVar: '--ihi-font-about-card-title', fallbackRole: 'display' },
      { key: 'aboutCardBody', label: 'Footer Card Visual & Deskripsi 3 Pilar', cssVar: '--ihi-font-about-card-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-programs',
    title: '4. Section "Program Pilihan" (Paket A, B, C)',
    subtitle: 'Judul program, paragraf pengantar, judul kartu Paket A/B/C, isi kartu & tombol daftar',
    previewTarget: 'home',
    previewSectionId: 'program',
    slots: [
      { key: 'programsEyebrow', label: 'Eyebrow Section Program', cssVar: '--ihi-font-programs-eyebrow', fallbackRole: 'sans' },
      { key: 'programsHeading', label: 'Judul Pengantar & Sub-judul "Program Pilihan"', cssVar: '--ihi-font-programs-heading', fallbackRole: 'display' },
      { key: 'programsIntro', label: 'Paragraf Pengantar Program', cssVar: '--ihi-font-programs-intro', fallbackRole: 'sans' },
      { key: 'programsCardTitle', label: 'Judul Kartu Paket A, B & C', cssVar: '--ihi-font-programs-card-title', fallbackRole: 'display' },
      { key: 'programsCardBody', label: 'Badge, Subjudul, Deskripsi & Checklist Paket', cssVar: '--ihi-font-programs-card-body', fallbackRole: 'sans' },
      { key: 'programsCardCta', label: 'Tombol Daftar Paket di Footer Card', cssVar: '--ihi-font-programs-card-cta', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-requirements',
    title: '5. Section "Persyaratan Program" (Tab Interaktif)',
    subtitle: 'Judul persyaratan, tombol tab Paket A/B/C, header kartu syarat & daftar dokumen',
    previewTarget: 'home',
    previewSectionId: 'persyaratan',
    slots: [
      { key: 'requirementsHeading', label: 'Eyebrow & Judul Section Persyaratan', cssVar: '--ihi-font-req-heading', fallbackRole: 'display' },
      { key: 'requirementsTab', label: 'Subjudul & Tombol Tab Paket A / B / C', cssVar: '--ihi-font-req-tab', fallbackRole: 'sans' },
      { key: 'requirementsCardTitle', label: 'Judul Header Kartu Persyaratan', cssVar: '--ihi-font-req-card-title', fallbackRole: 'display' },
      { key: 'requirementsBody', label: 'Daftar Checklist Syarat & Footer Kartu', cssVar: '--ihi-font-req-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-facilities',
    title: '6. Section "Fasilitas yang Didapat"',
    subtitle: 'Judul section fasilitas, nomor/judul 4 kartu fasilitas & rincian jenjang ijazah',
    previewTarget: 'home',
    previewSectionId: 'fasilitas',
    slots: [
      { key: 'facilitiesHeading', label: 'Eyebrow & Judul Section Fasilitas', cssVar: '--ihi-font-fac-heading', fallbackRole: 'display' },
      { key: 'facilitiesCardTitle', label: 'Nomor & Judul 4 Kartu Fasilitas', cssVar: '--ihi-font-fac-card-title', fallbackRole: 'display' },
      { key: 'facilitiesCardBody', label: 'Subjudul, Deskripsi Fasilitas & Jenjang Ijazah', cssVar: '--ihi-font-fac-card-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-testimonials',
    title: '7. Section "Apa Kata Mereka?" (Testimoni)',
    subtitle: 'Judul testimoni, kutipan cerita peserta, nama, usia & status lulusan',
    previewTarget: 'home',
    previewSectionId: 'testimoni',
    slots: [
      { key: 'testimonialsHeading', label: 'Eyebrow & Judul Section Testimoni', cssVar: '--ihi-font-testi-heading', fallbackRole: 'display' },
      { key: 'testimonialsQuote', label: 'Teks Kutipan Testimoni Peserta', cssVar: '--ihi-font-testi-quote', fallbackRole: 'sans' },
      { key: 'testimonialsAuthor', label: 'Nama, Usia & Status Lulusan Peserta', cssVar: '--ihi-font-testi-author', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-pricing',
    title: '8. Section "Biaya Investasi Pendidikan"',
    subtitle: 'Judul biaya, headline promo, angka harga coret & promo, checklist benefit & tombol CTA',
    previewTarget: 'home',
    previewSectionId: 'biaya',
    slots: [
      { key: 'pricingHeading', label: 'Judul Biaya, Badge & Headline Promo', cssVar: '--ihi-font-pricing-heading', fallbackRole: 'display' },
      { key: 'pricingAmount', label: 'Nominal Harga Normal & Harga Promo Utama', cssVar: '--ihi-font-pricing-amount', fallbackRole: 'display' },
      { key: 'pricingBody', label: 'Checklist Benefit, Catatan Kaki & Footer Card', cssVar: '--ihi-font-pricing-body', fallbackRole: 'sans' },
      { key: 'pricingCta', label: 'Tombol Daftar & Konsultasi Biaya', cssVar: '--ihi-font-pricing-cta', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-qris',
    title: '9. Section "Panduan Pembayaran QRIS"',
    subtitle: 'Judul panduan QRIS, info merchant/NMID, 5 langkah pembayaran & daftar bank/e-wallet',
    previewTarget: 'home',
    previewSectionId: 'pembayaran',
    slots: [
      { key: 'qrisHeading', label: 'Judul Section & Header Kartu QRIS', cssVar: '--ihi-font-qris-heading', fallbackRole: 'display' },
      { key: 'qrisBody', label: 'Info Merchant/NMID, 5 Langkah, Aplikasi & Tombol QRIS', cssVar: '--ihi-font-qris-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-articles',
    title: '10. Artikel & Blog Edukasi (Kartu, Daftar & Isi Artikel)',
    subtitle: 'Judul section artikel, judul tiap artikel, ringkasan/kategori, sub-judul bab (H2/H3) & isi paragraf artikel',
    previewTarget: 'article-detail',
    previewSectionId: 'artikel',
    slots: [
      { key: 'articlesSectionHeading', label: 'Judul Section & Halaman Indeks Artikel', cssVar: '--ihi-font-articles-heading', fallbackRole: 'display' },
      { key: 'articleTitle', label: 'Judul Artikel (Kartu & H1 Halaman Baca Artikel)', cssVar: '--ihi-font-article-title', fallbackRole: 'display' },
      { key: 'articleExcerpt', label: 'Ringkasan (Excerpt), Kategori, Tanggal & Penulis', cssVar: '--ihi-font-article-excerpt', fallbackRole: 'sans' },
      { key: 'articleContentHeading', label: 'Sub-judul Bab (H2 / H3) di Dalam Isi Artikel', cssVar: '--ihi-font-article-content-heading', fallbackRole: 'display' },
      { key: 'articleContentBody', label: 'Paragraf, List & Kutipan Isi Artikel Lengkap', cssVar: '--ihi-font-article-content-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-faq',
    title: '11. Section FAQ (Pertanyaan Umum)',
    subtitle: 'Judul FAQ, teks baris pertanyaan accordion & teks jawaban FAQ',
    previewTarget: 'home',
    previewSectionId: 'faq',
    slots: [
      { key: 'faqHeading', label: 'Eyebrow & Judul Section FAQ', cssVar: '--ihi-font-faq-heading', fallbackRole: 'display' },
      { key: 'faqQuestion', label: 'Teks Pertanyaan Accordion FAQ', cssVar: '--ihi-font-faq-question', fallbackRole: 'sans' },
      { key: 'faqAnswer', label: 'Teks Jawaban Accordion FAQ', cssVar: '--ihi-font-faq-answer', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-registration',
    title: '12. Formulir Pendaftaran Online & Portal Siswa',
    subtitle: 'Judul halaman daftar & portal siswa, label 17 biodata/6 dokumen, input teks & tombol kirim',
    previewTarget: 'daftar',
    slots: [
      { key: 'formHeading', label: 'Judul Halaman Daftar, Portal Siswa & Header Card Form', cssVar: '--ihi-font-form-heading', fallbackRole: 'display' },
      { key: 'formLabel', label: 'Label 17 Biodata, Deskripsi & Kartu 6 Dokumen', cssVar: '--ihi-font-form-label', fallbackRole: 'sans' },
      { key: 'formInput', label: 'Isi Input, Dropdown Wilayah, Umur Real-Time & Tombol', cssVar: '--ihi-font-form-input', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-legal',
    title: '13. Halaman Legal (Kebijakan Privacy & Terms)',
    subtitle: 'Judul halaman legal, sub-judul pasal/bab, dan isi paragraf ketentuan',
    previewTarget: 'legal',
    slots: [
      { key: 'legalHeading', label: 'Judul Halaman & Sub-judul Bab Legal (H2/H3)', cssVar: '--ihi-font-legal-heading', fallbackRole: 'display' },
      { key: 'legalBody', label: 'Paragraf & Poin Isi Halaman Legal', cssVar: '--ihi-font-legal-body', fallbackRole: 'sans' },
    ],
  },
  {
    id: 'font-footer',
    title: '14. Footer Website & Tombol Floating WhatsApp',
    subtitle: 'Banner CTA atas footer, judul kolom footer, deskripsi, menu bawah, alamat, kontak & copyright',
    previewTarget: 'home',
    slots: [
      { key: 'footerBannerHeading', label: 'Judul Banner CTA Atas Footer', cssVar: '--ihi-font-footer-banner-heading', fallbackRole: 'display' },
      { key: 'footerBannerBody', label: 'Subjudul & Tombol Banner CTA Atas Footer', cssVar: '--ihi-font-footer-banner-body', fallbackRole: 'sans' },
      { key: 'footerHeading', label: 'Nama Brand & Heading Kolom Footer', cssVar: '--ihi-font-footer-heading', fallbackRole: 'display' },
      { key: 'footerBody', label: 'Deskripsi, Tautan, Alamat, Kontak, Copyright & Floating WA', cssVar: '--ihi-font-footer-body', fallbackRole: 'sans' },
    ],
  },
];

export const ALL_FONT_SLOTS: FontSlotDefinition[] = FONT_SLOT_GROUPS.flatMap((g) => g.slots);

export const DEFAULT_ELEMENT_FONTS: ElementFonts = ALL_FONT_SLOTS.reduce((acc, slot) => {
  acc[slot.key] = 'inherit';
  return acc;
}, {} as ElementFonts);
