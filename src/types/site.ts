export type PaketLevel = 'Paket A' | 'Paket B' | 'Paket C';
export type GenderType = 'L' | 'P';
export type LastDiplomaType = 'SD' | 'SMP';
export type RegistrationStatus =
  | 'Baru'
  | 'Menunggu Verifikasi'
  | 'Perlu Revisi'
  | 'Terverifikasi'
  | 'Aktif Belajar';

export type DocumentFieldKey =
  | 'akteKelahiran'
  | 'kartuKeluarga'
  | 'ijazahSD'
  | 'ijazahSMP'
  | 'pasFoto3x4'
  | 'buktiPembayaran';

export type DisplayFontOption =
  | 'Playfair Display'
  | 'Cormorant Garamond'
  | 'Lora'
  | 'Montserrat'
  | 'Poppins'
  | 'Plus Jakarta Sans';

export type BodyFontOption =
  | 'Plus Jakarta Sans'
  | 'Inter'
  | 'DM Sans'
  | 'Poppins'
  | 'Nunito Sans';

export interface UploadedFileRef {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url: string;
  uploadedAt: string;
}

export interface StudentRegistration {
  id: string;
  registrationCode: string;
  status: RegistrationStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
  profilePhoto: UploadedFileRef | null;
  namaLengkap: string;
  gender: GenderType;
  jenjangPaket: PaketLevel;
  tempatLahir: string;
  tanggalLahir: string;
  alamatLengkap: string;
  provinsiId: string;
  provinsiNama: string;
  kotaId: string;
  kotaNama: string;
  kecamatanId: string;
  kecamatanNama: string;
  kelurahanId: string;
  kelurahanNama: string;
  nik: string;
  namaIbuKandung: string;
  ijazahTerakhir: LastDiplomaType;
  tahunLulus: string;
  nomorWhatsapp: string;
  email: string;
  documents: Record<DocumentFieldKey, UploadedFileRef | null>;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  contentHtml: string;
  coverImage: string;
  coverAlt: string;
  author: string;
  status: 'published' | 'draft';
  publishedAt: string;
  metaTitle: string;
  metaDescription: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  alt: string;
  createdAt: string;
}

export interface ThemeTokens {
  // Global Page & Typography
  pageBg: string;
  pageBgAlt: string;
  surfaceBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderColor: string;
  accentGold: string;
  accentGoldHover: string;
  fontDisplay: DisplayFontOption;
  fontSans: BodyFontOption;
  fontScalePercent: number;

  // Header / Navbar
  navbarBg: string;
  navbarScrolledBg: string;
  navbarBlurPx: number;
  navbarOpacity: number;
  navbarTitleColor: string;
  navbarLinkColor: string;
  navbarLinkHoverColor: string;
  navbarCtaBg: string;
  navbarCtaText: string;
  navbarCtaBorder: string;
  navbarCtaHoverBg: string;
  mobileDrawerBg: string;
  mobileDrawerText: string;

  // Hero Section
  heroBgStart: string;
  heroBgEnd: string;
  heroOverlayColor: string;
  heroOverlayOpacity: number;
  heroEyebrowColor: string;
  heroBadgeBg: string;
  heroBadgeText: string;
  heroHeadlineColor: string;
  heroSubheadlineColor: string;
  heroPrimaryBtnBg: string;
  heroPrimaryBtnText: string;
  heroPrimaryBtnHoverBg: string;
  heroSecondaryBtnBg: string;
  heroSecondaryBtnText: string;
  heroSecondaryBtnBorder: string;
  heroGlassBg: string;
  heroGlassBorder: string;
  heroGlassText: string;

  // Cardbox
  cardBg: string;
  cardHoverBg: string;
  cardBorder: string;
  cardShadowColor: string;
  cardIconBg: string;
  cardIconColor: string;
  cardBadgeBg: string;
  cardBadgeText: string;

  // Glass Card
  glassCardBg: string;
  glassCardOpacity: number;
  glassCardBlurPx: number;
  glassCardBorder: string;
  glassCardText: string;

  // Header Card & Footer Card
  headerCardBg: string;
  headerCardText: string;
  headerCardSubtext: string;
  headerCardBorder: string;
  footerCardBg: string;
  footerCardText: string;
  footerCardBorder: string;
  footerCardBtnBg: string;
  footerCardBtnText: string;

  // Interactive Controls
  primaryBtnBg: string;
  primaryBtnText: string;
  primaryBtnHoverBg: string;
  secondaryBtnBg: string;
  secondaryBtnText: string;
  secondaryBtnBorder: string;
  whatsappBtnBg: string;
  whatsappBtnText: string;
  floatingWaBg: string;
  floatingWaIcon: string;
  floatingWaPulse: string;
  tabActiveBg: string;
  tabActiveText: string;
  tabInactiveBg: string;
  tabInactiveText: string;
  faqHeaderBg: string;
  faqHeaderText: string;
  faqBodyBg: string;
  faqBodyText: string;
  faqBorder: string;
  inputBg: string;
  inputText: string;
  inputLabel: string;
  inputBorder: string;
  inputFocusRing: string;
  inputError: string;

  // Footer Website
  footerBg: string;
  footerTopCardBg: string;
  footerTopCardText: string;
  footerHeadingColor: string;
  footerTextColor: string;
  footerLinkColor: string;
  footerLinkHoverColor: string;
  footerDividerColor: string;
  footerCopyrightBg: string;
  footerCopyrightText: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProgramItem {
  id: string;
  level: PaketLevel;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  badge: string;
  isPopular: boolean;
  ctaLabel: string;
  image: string;
  highlights: string[];
}

export interface RequirementGroup {
  id: string;
  level: PaketLevel;
  tabLabel: string;
  title: string;
  items: string[];
}

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  extraListTitle?: string;
  extraList?: string[];
  icon: 'laptop' | 'book' | 'users' | 'award' | 'shield' | 'clock';
}

export interface TestimonialItem {
  id: string;
  name: string;
  age: string;
  roleTag: string;
  quote: string;
  rating: number;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QrisPaymentConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  merchantName: string;
  nmid: string;
  amountLabel: string;
  qrisImageUrl: string;
  qrisImageAlt: string;
  supportedApps: string[];
  steps: string[];
  note: string;
  ctaUploadLabel: string;
}

export type SectionKey =
  | 'hero'
  | 'about'
  | 'programs'
  | 'requirements'
  | 'facilities'
  | 'testimonials'
  | 'pricing'
  | 'qris'
  | 'articles'
  | 'faq';

export interface SiteConfig {
  version: number;
  updatedAt: string;
  theme: ThemeTokens;
  header: {
    brandTitle: string;
    brandSubtitle: string;
    logoUrl: string;
    logoAlt: string;
    navItems: NavItem[];
    portalButtonLabel: string;
    ctaButtonLabel: string;
    ctaButtonHref: string;
  };
  hero: {
    eyebrow: string;
    trustBadge: string;
    headline: string;
    brandLine: string;
    subheadline: string;
    primaryCtaLabel: string;
    whatsappNumber: string;
    whatsappMessage: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    trustIndicators: string[];
    heroImageUrl: string;
    heroImageAlt: string;
    heroImageOverlayText: string;
    heroCardTitle: string;
    heroCardSubtitle: string;
    heroCardStatLabel: string;
    heroCardStatValue: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    imageUrl: string;
    imageAlt: string;
    cardHeaderTitle: string;
    cardHeaderBadge: string;
    cardFooterText: string;
    pillars: { title: string; desc: string }[];
  };
  programs: {
    eyebrow: string;
    introTitle: string;
    introParagraphs: string[];
    listTitle: string;
    items: ProgramItem[];
  };
  requirements: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: RequirementGroup[];
  };
  facilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FacilityItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    badgeText: string;
    promoHeadline: string;
    normalPrice: string;
    promoPrice: string;
    ctaIntroText: string;
    ctaButtonLabel: string;
    ctaButtonHref: string;
    secondaryCtaLabel: string;
    footnote: string;
    includedItems: string[];
  };
  qris: QrisPaymentConfig;
  articlesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  legal: {
    privacyTitle: string;
    privacyHtml: string;
    termsTitle: string;
    termsHtml: string;
  };
  footer: {
    shortDescription: string;
    topBannerTitle: string;
    topBannerSubtitle: string;
    topBannerCtaLabel: string;
    addressLabel: string;
    address: string;
    contactLabel: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    privacyLabel: string;
    termsLabel: string;
    copyrightText: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
    ga4Id: string;
    metaPixelId: string;
    tiktokPixelId: string;
  };
  sectionVisibility: Record<SectionKey, boolean>;
  sectionOrder: SectionKey[];
}

export interface PersistenceAdapter {
  mode: 'github' | 'vps';
  getStorageLabel(): string;
  getConfig(): Promise<SiteConfig>;
  saveConfig(config: SiteConfig): Promise<SiteConfig>;
  listArticles(): Promise<Article[]>;
  saveArticle(article: Article): Promise<Article>;
  deleteArticle(id: string): Promise<void>;
  listRegistrations(): Promise<StudentRegistration[]>;
  lookupRegistration(codeOrNik: string, birthDate?: string): Promise<StudentRegistration | null>;
  createRegistration(
    data: Omit<StudentRegistration, 'id' | 'registrationCode' | 'status' | 'adminNotes' | 'createdAt' | 'updatedAt'>
  ): Promise<StudentRegistration>;
  updateRegistration(id: string, patch: Partial<StudentRegistration>): Promise<StudentRegistration>;
  deleteRegistration(id: string): Promise<void>;
  uploadFile(file: File, category?: 'document' | 'media'): Promise<UploadedFileRef>;
  listMedia(): Promise<MediaAsset[]>;
  deleteMedia(id: string): Promise<void>;
  loginAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }>;
  checkAdminSession(): Promise<boolean>;
  logoutAdmin(): Promise<void>;
}
