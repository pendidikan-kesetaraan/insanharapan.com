import { DEFAULT_ELEMENT_FONTS } from '@/data/fontCatalog';
import type { Article, MediaAsset, SiteConfig, ThemeTokens } from '@/types/site';

export const DEFAULT_LUXURY_THEME: ThemeTokens = {
  // Global Page & Typography
  pageBg: '#FAF9F6',
  pageBgAlt: '#F3EFE7',
  surfaceBg: '#FFFFFF',
  textPrimary: '#0B1F3A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  borderColor: '#E5DEC9',
  accentGold: '#C9A24D',
  accentGoldHover: '#B48A34',
  fontDisplay: 'Playfair Display',
  fontSans: 'Plus Jakarta Sans',
  fontScalePercent: 100,

  // Header / Navbar
  navbarBg: '#071428',
  navbarScrolledBg: '#071428',
  navbarBlurPx: 18,
  navbarOpacity: 92,
  navbarTitleColor: '#FFFFFF',
  navbarLinkColor: '#E2E8F0',
  navbarLinkHoverColor: '#E5C97B',
  navbarCtaBg: '#C9A24D',
  navbarCtaText: '#071428',
  navbarCtaBorder: '#E5C97B',
  navbarCtaHoverBg: '#DEC074',
  mobileDrawerBg: '#071428',
  mobileDrawerText: '#F8FAFC',

  // Hero Section
  heroBgStart: '#071428',
  heroBgEnd: '#102A4C',
  heroOverlayColor: '#071428',
  heroOverlayOpacity: 55,
  heroEyebrowColor: '#E5C97B',
  heroBadgeBg: '#12294A',
  heroBadgeText: '#F3DC9B',
  heroHeadlineColor: '#FFFFFF',
  heroSubheadlineColor: '#D6DFEC',
  heroPrimaryBtnBg: '#0F9D76',
  heroPrimaryBtnText: '#FFFFFF',
  heroPrimaryBtnHoverBg: '#0B7D5E',
  heroSecondaryBtnBg: '#C9A24D',
  heroSecondaryBtnText: '#071428',
  heroSecondaryBtnBorder: '#E5C97B',
  heroGlassBg: '#0D2240',
  heroGlassBorder: '#C9A24D',
  heroGlassText: '#F8FAFC',

  // Cardbox
  cardBg: '#FFFFFF',
  cardHoverBg: '#FFFDF8',
  cardBorder: '#E6DFCE',
  cardShadowColor: '#0B1F3A',
  cardIconBg: '#F6F0E1',
  cardIconColor: '#9C7624',
  cardBadgeBg: '#0B1F3A',
  cardBadgeText: '#F3DC9B',

  // Glass Card
  glassCardBg: '#FFFFFF',
  glassCardOpacity: 82,
  glassCardBlurPx: 18,
  glassCardBorder: '#D8C28B',
  glassCardText: '#0B1F3A',

  // Header Card & Footer Card
  headerCardBg: '#0B1F3A',
  headerCardText: '#FFFFFF',
  headerCardSubtext: '#E5C97B',
  headerCardBorder: '#1E3A5F',
  footerCardBg: '#F7F3EA',
  footerCardText: '#334155',
  footerCardBorder: '#E6DFCE',
  footerCardBtnBg: '#0B1F3A',
  footerCardBtnText: '#FFFFFF',

  // Interactive Controls
  primaryBtnBg: '#0B1F3A',
  primaryBtnText: '#FFFFFF',
  primaryBtnHoverBg: '#16355E',
  secondaryBtnBg: '#FFFFFF',
  secondaryBtnText: '#0B1F3A',
  secondaryBtnBorder: '#C9A24D',
  whatsappBtnBg: '#0F9D76',
  whatsappBtnText: '#FFFFFF',
  floatingWaBg: '#0F9D76',
  floatingWaIcon: '#FFFFFF',
  floatingWaPulse: '#34D399',
  tabActiveBg: '#0B1F3A',
  tabActiveText: '#F3DC9B',
  tabInactiveBg: '#FFFFFF',
  tabInactiveText: '#334155',
  faqHeaderBg: '#FFFFFF',
  faqHeaderText: '#0B1F3A',
  faqBodyBg: '#FAF8F3',
  faqBodyText: '#475569',
  faqBorder: '#E6DFCE',
  inputBg: '#FFFFFF',
  inputText: '#0B1F3A',
  inputLabel: '#1E293B',
  inputBorder: '#CBD5E1',
  inputFocusRing: '#C9A24D',
  inputError: '#DC2626',

  // Footer Website
  footerBg: '#061020',
  footerTopCardBg: '#0E2442',
  footerTopCardText: '#FFFFFF',
  footerHeadingColor: '#E5C97B',
  footerTextColor: '#CBD5E1',
  footerLinkColor: '#E2E8F0',
  footerLinkHoverColor: '#E5C97B',
  footerDividerColor: '#1E3352',
  footerCopyrightBg: '#040B16',
  footerCopyrightText: '#94A3B8',
};

export const LUXURY_THEME_PRESETS: Record<string, { name: string; description: string; tokens: ThemeTokens }> = {
  royalAcademic: {
    name: 'Royal Academic Luxury',
    description: 'Midnight Navy, Champagne Gold & Warm Ivory — default signature',
    tokens: DEFAULT_LUXURY_THEME,
  },
  emeraldPrestige: {
    name: 'Emerald Heritage Prestige',
    description: 'Deep Forest Emerald, Warm Gold & Soft Pearl',
    tokens: {
      ...DEFAULT_LUXURY_THEME,
      pageBg: '#F8FAF8',
      pageBgAlt: '#EEF3EF',
      textPrimary: '#0B2B26',
      borderColor: '#D5E2DA',
      navbarBg: '#07221E',
      navbarScrolledBg: '#07221E',
      mobileDrawerBg: '#07221E',
      heroBgStart: '#06201C',
      heroBgEnd: '#103D35',
      heroOverlayColor: '#06201C',
      heroBadgeBg: '#0E342D',
      heroGlassBg: '#0B2F29',
      headerCardBg: '#0A2E28',
      headerCardBorder: '#1A4D44',
      footerCardBtnBg: '#0A2E28',
      primaryBtnBg: '#0A2E28',
      primaryBtnHoverBg: '#12463D',
      tabActiveBg: '#0A2E28',
      cardBadgeBg: '#0A2E28',
      footerBg: '#041714',
      footerTopCardBg: '#0B2D27',
      footerCopyrightBg: '#020E0C',
    },
  },
  obsidianGold: {
    name: 'Obsidian & Satin Gold',
    description: 'Charcoal Obsidian, Satin Gold & Alabaster',
    tokens: {
      ...DEFAULT_LUXURY_THEME,
      pageBg: '#F9F8F6',
      pageBgAlt: '#F0EDE7',
      textPrimary: '#141414',
      navbarBg: '#111111',
      navbarScrolledBg: '#111111',
      mobileDrawerBg: '#111111',
      heroBgStart: '#0D0D0F',
      heroBgEnd: '#23201B',
      heroOverlayColor: '#0D0D0F',
      heroBadgeBg: '#26221B',
      heroGlassBg: '#1C1A16',
      headerCardBg: '#161618',
      headerCardBorder: '#342F25',
      footerCardBtnBg: '#161618',
      primaryBtnBg: '#161618',
      primaryBtnHoverBg: '#2B2B30',
      tabActiveBg: '#161618',
      cardBadgeBg: '#161618',
      footerBg: '#0C0C0E',
      footerTopCardBg: '#1A1815',
      footerCopyrightBg: '#070708',
    },
  },
  classicIvory: {
    name: 'Classic Ivory & Sapphire',
    description: 'Bright Editorial Sapphire, Warm Cream & Brass',
    tokens: {
      ...DEFAULT_LUXURY_THEME,
      pageBg: '#FFFFFF',
      pageBgAlt: '#F5F7FA',
      textPrimary: '#102447',
      navbarBg: '#102447',
      navbarScrolledBg: '#102447',
      heroBgStart: '#102447',
      heroBgEnd: '#1C3F7A',
      headerCardBg: '#163566',
      primaryBtnBg: '#163566',
      footerCardBtnBg: '#163566',
      tabActiveBg: '#163566',
      footerBg: '#0C1B36',
      footerTopCardBg: '#16315E',
      footerCopyrightBg: '#081224',
    },
  },
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  updatedAt: '2026-12-15T00:00:00.000Z',
  theme: DEFAULT_LUXURY_THEME,
  fonts: DEFAULT_ELEMENT_FONTS,
  header: {
    brandTitle: 'Insan Harapan Indonesia',
    brandSubtitle: 'Kelas Belajar Online Kejar Paket A, B & C',
    logoUrl: '',
    logoAlt: 'Logo Insan Harapan Indonesia',
    navItems: [
      { id: 'nav-beranda', label: 'Beranda', href: '/#beranda' },
      { id: 'nav-tentang', label: 'Tentang', href: '/#tentang' },
      { id: 'nav-program', label: 'Program', href: '/#program' },
      { id: 'nav-biaya', label: 'Biaya', href: '/#biaya' },
      { id: 'nav-qris', label: 'Pembayaran', href: '/#pembayaran' },
      { id: 'nav-artikel', label: 'Artikel', href: '/artikel' },
      { id: 'nav-daftar', label: 'Daftar', href: '/daftar' },
    ],
    portalButtonLabel: 'Portal Siswa',
    ctaButtonLabel: 'Daftar Sekarang',
    ctaButtonHref: '/daftar',
  },
  hero: {
    eyebrow: 'Selamat datang di',
    trustBadge: 'Program Pendidikan Kesetaraan Nonformal • 100% Online • Durasi Efisien 1 Tahun',
    headline: 'KELAS BELAJAR ONLINE KEJAR PAKET A, B dan C',
    brandLine: 'Insan Harapan Indonesia',
    subheadline:
      'Lanjutkan pendidikan setara SD, SMP, hingga SMA dengan sistem belajar yang fleksibel, terjangkau, dan mudah diikuti dari mana saja bersama bimbingan tutor berpengalaman.',
    primaryCtaLabel: 'KONSULTASI GRATIS SEKARANG',
    whatsappNumber: '08973301052',
    whatsappMessage:
      'Halo Admin Insan Harapan Indonesia, saya ingin konsultasi gratis mengenai program Kelas Belajar Online Kejar Paket A, B, dan C.',
    secondaryCtaLabel: 'DAFTAR SEKARANG',
    secondaryCtaHref: '/daftar',
    trustIndicators: [
      'Durasi Efisien 1 Tahun Program Belajar',
      '100% Pembelajaran Online Fleksibel',
      'E-Modul Digital & Tutor Berpengalaman',
      'Ijazah Resmi Mitra PKBM Dinas Pendidikan',
    ],
    heroImageUrl: '/images/hero-study.jpg',
    heroImageAlt: 'Peserta didik belajar online secara fleksibel di Insan Harapan Indonesia',
    heroImageFit: 'cover',
    heroBgImageUrl: '',
    heroImageOverlayText: 'Belajar Fleksibel Dari Mana Saja',
    heroCardTitle: 'Pendaftaran Gelombang 1 Dibuka',
    heroCardSubtitle: 'Program Paket A (SD), Paket B (SMP), dan Paket C (SMA)',
    heroCardStatLabel: 'Durasi Program',
    heroCardStatValue: '1 Tahun',
  },
  about: {
    eyebrow: 'Mengenal Insan Harapan Indonesia',
    title: 'Siapa Kami',
    paragraphs: [
      'Insan Harapan Indonesia adalah program belajar online yang menyediakan program pembelajaran nonformal setara Paket A, B, dan C.',
      'Kami hadir untuk membantu masyarakat yang ingin melanjutkan pendidikan ke jenjang berikutnya melalui sistem belajar yang fleksibel, terjangkau, dan mudah diikuti dari mana saja.',
      'Program pembelajaran di Insan Harapan Indonesia berfokus pada pengembangan pengetahuan, peningkatan keterampilan, serta pembentukan kebiasaan belajar mandiri guna menunjang karier dan pengembangan diri peserta.',
    ],
    imageUrl: '/images/about-study.jpg',
    imageAlt: 'Suasana belajar mandiri dengan e-modul digital Insan Harapan Indonesia',
    cardHeaderTitle: 'Pendidikan Kesetaraan Modern',
    cardHeaderBadge: '100% Online',
    cardFooterText: 'Fleksibel diikuti sambil bekerja maupun dari rumah di seluruh Indonesia',
    pillars: [
      {
        title: 'Pengembangan Pengetahuan',
        desc: 'Materi pembelajaran terstruktur yang mudah dipahami sesuai standar pendidikan kesetaraan.',
      },
      {
        title: 'Peningkatan Keterampilan',
        desc: 'Pendampingan intensif tutor untuk memperkuat kesiapan akademik dan dunia kerja.',
      },
      {
        title: 'Kebiasaan Belajar Mandiri',
        desc: 'E-modul digital yang dapat diakses kapan saja guna menunjang karier dan pengembangan diri.',
      },
    ],
  },
  programs: {
    eyebrow: 'Kurikulum Kesetaraan Terstruktur',
    introTitle: 'Program Yang Kami Tawarkan',
    introParagraphs: [
      'Di Insan Harapan Indonesia, kami menghadirkan program belajar nonformal yang membantu peserta menyelesaikan pendidikan setara Paket A, B, dan C dengan sistem belajar fleksibel dan durasi yang efisien — hanya 1 tahun program belajar.',
      'Setiap peserta akan mengikuti pembelajaran secara online dengan bimbingan tutor berpengalaman dan panduan belajar yang mudah diikuti.',
      'Seluruh proses pembelajaran berfokus pada pemahaman materi, pendalaman konsep, dan kesiapan menghadapi ujian kesetaraan.',
    ],
    listTitle: 'Program Pilihan',
    items: [
      {
        id: 'paket-a',
        level: 'Paket A',
        title: 'Paket A (Setara SD)',
        subtitle: 'Jenjang Pendidikan Dasar Setara SD/MI',
        description:
          'Mulai langkah awal menuju pendidikan dasar yang lengkap dengan metode belajar ringan, menyenangkan, dan terstruktur, sehingga mudah diikuti oleh siapa saja.',
        duration: '1 Tahun Program Belajar',
        badge: 'Setara SD/MI',
        isPopular: false,
        ctaLabel: 'Daftar Paket A',
        image: '/images/about-study.jpg',
        highlights: [
          'Metode belajar ringan & terstruktur',
          'E-Modul lengkap berstandar kesetaraan',
          'Ijazah resmi setara SD/MI via mitra PKBM',
        ],
      },
      {
        id: 'paket-b',
        level: 'Paket B',
        title: 'Paket B (Setara SMP)',
        subtitle: 'Jenjang Pendidikan Menengah Pertama Setara SMP/MTs',
        description:
          'Kembangkan pemahaman pelajaran inti dan keterampilan berpikir logis secara bertahap, sehingga peserta siap menghadapi tantangan jenjang berikutnya.',
        duration: '1 Tahun Program Belajar',
        badge: 'Setara SMP/MTs',
        isPopular: false,
        ctaLabel: 'Daftar Paket B',
        image: '/images/hero-study.jpg',
        highlights: [
          'Pendalaman pelajaran inti & logika',
          'Pendampingan tutor berpengalaman',
          'Ijazah resmi setara SMP/MTs via mitra PKBM',
        ],
      },
      {
        id: 'paket-c',
        level: 'Paket C',
        title: 'Paket C (Setara SMA)',
        subtitle: 'Jenjang Pendidikan Menengah Atas Setara SMA/MA',
        description:
          'Siapkan diri untuk melanjutkan pendidikan ke perguruan tinggi atau memperluas peluang karier melalui program belajar terstruktur dan efisien dalam 1 tahun.',
        duration: '1 Tahun Program Belajar',
        badge: 'Paling Populer',
        isPopular: true,
        ctaLabel: 'Daftar Paket C',
        image: '/images/article-future.jpg',
        highlights: [
          'Siap daftar kuliah & melamar pekerjaan',
          'Belajar online fleksibel sambil bekerja',
          'Ijazah resmi setara SMA/MA via mitra PKBM',
        ],
      },
    ],
  },
  requirements: {
    eyebrow: 'Kelengkapan Administrasi',
    title: 'Persyaratan Program Online Kejar Paket',
    subtitle:
      'Pilih jenjang program di bawah ini untuk melihat syarat dokumen yang diperlukan sebelum mendaftar secara online.',
    groups: [
      {
        id: 'req-a',
        level: 'Paket A',
        tabLabel: 'Paket A (Setara SD)',
        title: 'Program Online Kejar Paket A (Setara SD)',
        items: [
          'Usia 12 tahun ke atas',
          'Memiliki Kartu Keluarga',
          'Memiliki Akta Kelahiran',
        ],
      },
      {
        id: 'req-b',
        level: 'Paket B',
        tabLabel: 'Paket B (Setara SMP)',
        title: 'Program Online Kejar Paket B (Setara SMP)',
        items: [
          'Pernah menyelesaikan SD/MI/Paket A, dilengkapi dengan dokumen pendukung',
          'Memiliki Kartu Keluarga',
          'Memiliki Akta Kelahiran',
        ],
      },
      {
        id: 'req-c',
        level: 'Paket C',
        tabLabel: 'Paket C (Setara SMA)',
        title: 'Program Online Kejar Paket C (Setara SMA)',
        items: [
          'Pernah menyelesaikan SMP/Mts/Paket B, dilengkapi dengan dokumen pendukung',
          'Memiliki Kartu Keluarga',
          'Memiliki Akta Kelahiran',
        ],
      },
    ],
  },
  facilities: {
    eyebrow: 'Keunggulan & Layanan Peserta',
    title: 'Fasilitas yang Didapat',
    subtitle:
      'Seluruh fasilitas dirancang agar peserta dapat belajar dengan nyaman, terarah, dan siap lulus ujian kesetaraan.',
    items: [
      {
        id: 'fac-1',
        number: '01',
        title: '1. Pembelajaran Online',
        description:
          'Peserta mengikuti proses belajar secara online melalui internet, komputer, atau perangkat lainnya. Metode ini memungkinkan peserta belajar dari mana saja dan kapan saja, tanpa harus bertemu langsung dengan tutor.',
        icon: 'laptop',
      },
      {
        id: 'fac-2',
        number: '02',
        title: '2. E-Modul Pembelajaran',
        description:
          'E-modul adalah bahan ajar digital untuk program Paket A, B, dan C, dirancang agar peserta dapat belajar secara mandiri. Materi disusun sesuai standar pendidikan kesetaraan sehingga peserta memiliki akses belajar yang lebih luas dan merata.',
        icon: 'book',
      },
      {
        id: 'fac-3',
        number: '03',
        title: '3. Pendampingan Tutor Berpengalaman',
        description:
          'Setiap peserta akan dibimbing oleh tutor yang berpengalaman untuk membantu memahami materi, menjawab pertanyaan, dan memberikan arahan belajar secara efektif.',
        icon: 'users',
      },
      {
        id: 'fac-4',
        number: '04',
        title: '4. Ijazah melalui Lembaga PKBM yang bermitra',
        description:
          'Peserta yang mengikuti program kelas belajar ini akan difasilitasi dalam proses memperoleh ijazah setara pendidikan formal melalui lembaga PKBM yang bermitra.',
        extraListTitle: 'Jenjang ijazah:',
        extraList: [
          'Paket A: setara SD/MI',
          'Paket B: setara SMP/MTs',
          'Paket C: setara SMA/MA',
        ],
        icon: 'award',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Bukti Nyata Lulusan',
    title: 'Apa Kata Mereka?',
    subtitle:
      'Pengalaman langsung peserta yang telah menyelesaikan pembelajaran online dan meraih ijazah kesetaraan resmi.',
    items: [
      {
        id: 'testi-nurul',
        name: 'Nurul',
        age: '20 Tahun',
        roleTag: 'Persiapan Daftar Kuliah',
        quote:
          'Yang paling saya rasakan adalah pendampingannya. Bukan cuma belajar, tapi juga diarahkan sampai proses ujian. Setelah lulus, saya mendapatkan ijazah resmi kesetaraan dari lembaga mitra dinas pendidikan. Sekarang saya sedang persiapan daftar kuliah.',
        rating: 5,
        avatarUrl: '',
      },
      {
        id: 'testi-dewi',
        name: 'Dewi',
        age: '22 Tahun',
        roleTag: 'Lulusan Paket C (Setara SMA)',
        quote:
          'Saya ikut kelas belajar online Paket C tahun lalu. Materinya jelas dan selalu ada tutor yang membantu saat bingung. Setelah pendampingan selesai, saya difasilitasi untuk mengikuti ujian kesetaraan melalui lembaga mitra resmi dinas pendidikan. Alhamdulillah saya lulus dan sekarang sudah pegang ijazah setara SMA.',
        rating: 5,
        avatarUrl: '',
      },
      {
        id: 'testi-bagas',
        name: 'Bagas',
        age: '25 Tahun',
        roleTag: 'Belajar Sambil Bekerja',
        quote:
          'Karena dulu tidak sempat lanjut sekolah, saya cari alternatif yang bisa dilakukan sambil bekerja. Di sini saya belajar online secara bertahap sampai akhirnya didaftarkan ke ujian kesetaraan lewat mitra dinas pendidikan. Hasilnya, saya lulus dan ijazahnya sekarang saya pakai untuk daftar kerja.',
        rating: 5,
        avatarUrl: '',
      },
    ],
  },
  pricing: {
    eyebrow: 'Penawaran Spesial Pendaftaran',
    title: 'Biaya Investasi Pendidikan',
    badgeText: 'PROMO GELOMBANG 1',
    promoHeadline: 'Daftar Sekarang dan Hemat Rp4.800.000!',
    normalPrice: 'Rp8.750.000',
    promoPrice: 'Rp3.950.000*',
    ctaIntroText: 'untuk selengkapnya silakan klik tombol di bawah ini:',
    ctaButtonLabel: 'DAFTAR SEKARANG',
    ctaButtonHref: '/daftar',
    secondaryCtaLabel: 'Konsultasi Biaya via WhatsApp',
    footnote: '*)berlaku untuk pendaftar gelombang 1',
    includedItems: [
      'Akses penuh Pembelajaran Online selama 1 Tahun Program Belajar',
      'E-Modul Pembelajaran Digital lengkap sesuai standar kesetaraan',
      'Pendampingan intensif oleh Tutor Berpengalaman hingga persiapan ujian',
      'Fasilitasi ujian kesetaraan & Ijazah Resmi melalui Lembaga PKBM Mitra Dinas Pendidikan',
    ],
  },
  qris: {
    eyebrow: 'Metode Pembayaran Resmi & Instan',
    title: 'Panduan Pembayaran Melalui QRIS',
    subtitle:
      'Selesaikan pembayaran biaya pendidikan dengan cepat, aman, dan terverifikasi otomatis menggunakan Mobile Banking maupun E-Wallet pilihan Anda.',
    merchantName: 'Insan Harapan Indonesia',
    nmid: 'QRIS Resmi Nasional — Insan Harapan Indonesia',
    amountLabel: 'Biaya Promo Gelombang 1: Rp3.950.000*',
    qrisImageUrl: '',
    qrisImageAlt: 'Kode QRIS Resmi Pembayaran Insan Harapan Indonesia',
    supportedApps: [
      'BCA Mobile',
      'BRI BRImo',
      'Mandiri Livin',
      'BNI Mobile',
      'BSI Mobile',
      'GoPay',
      'OVO',
      'DANA',
      'ShopeePay',
      'LinkAja',
    ],
    steps: [
      'Buka aplikasi Mobile Banking (BCA, BRI, Mandiri, BNI, BSI, dll.) atau E-Wallet (GoPay, OVO, DANA, ShopeePay, LinkAja) di smartphone Anda.',
      'Pilih menu Scan QR / Bayar QRIS, lalu arahkan kamera ke gambar QRIS resmi Insan Harapan Indonesia di samping (atau klik "Unduh QRIS" lalu pilih dari galeri HP Anda).',
      'Pastikan nama penerima/merchant yang muncul adalah "Insan Harapan Indonesia", lalu masukkan nominal pembayaran sesuai program yang dipilih.',
      'Selesaikan transaksi pembayaran dan simpan tangkapan layar (screenshot) atau struk digital Bukti Pembayaran yang berhasil.',
      'Unggah Bukti Pembayaran pada formulir Pendaftaran Online (/daftar) atau di Portal Siswa, lalu klik tombol konfirmasi ke WhatsApp Admin (08973301052).',
    ],
    note: 'Demi keamanan transaksi, pastikan nama merchant tertera resmi "Insan Harapan Indonesia" sebelum menekan tombol Bayar, dan simpan bukti transaksi Anda.',
    ctaUploadLabel: 'Upload Bukti Pembayaran & Daftar',
  },
  articlesSection: {
    eyebrow: 'Wawasan & Informasi Pendidikan',
    title: 'Artikel & Panduan Kesetaraan',
    subtitle:
      'Pelajari informasi terbaru seputar pendidikan kesetaraan Paket A, B, dan C, peluang kuliah, serta tips belajar online efektif.',
  },
  faq: {
    eyebrow: 'Pertanyaan Umum',
    title: 'Yang Sering Ditanyakan Calon Peserta',
    subtitle:
      'Temukan jawaban cepat atas pertanyaan utama seputar sistem belajar, legalitas ijazah, dan proses pendaftaran.',
    items: [
      {
        id: 'faq-1',
        question: 'Apakah ijazah Kejar Paket A, B, dan C resmi dan bisa dipakai untuk kuliah atau melamar kerja?',
        answer:
          'Ya. Peserta difasilitasi mengikuti ujian kesetaraan melalui lembaga PKBM yang bermitra resmi dengan dinas pendidikan. Ijazah kesetaraan Paket A (setara SD/MI), Paket B (setara SMP/MTs), dan Paket C (setara SMA/MA) diakui secara resmi untuk melanjutkan ke jenjang pendidikan berikutnya, kuliah di perguruan tinggi, maupun melamar pekerjaan.',
      },
      {
        id: 'faq-2',
        question: 'Apakah kelas belajar online ini bisa diikuti sambil bekerja?',
        answer:
          'Tentu bisa. Sistem pembelajaran di Insan Harapan Indonesia dirancang 100% online menggunakan perangkat internet, HP, atau komputer sehingga dapat diikuti dari mana saja dan kapan saja secara fleksibel tanpa harus bertemu tatap muka.',
      },
      {
        id: 'faq-3',
        question: 'Berapa lama durasi program belajar hingga lulus ujian kesetaraan?',
        answer:
          'Program belajar di Insan Harapan Indonesia dirancang dengan sistem yang fleksibel dan durasi efisien — hanya 1 tahun program belajar, berfokus pada pemahaman materi, pendalaman konsep, dan kesiapan menghadapi ujian kesetaraan.',
      },
      {
        id: 'faq-4',
        question: 'Dokumen apa saja yang wajib disiapkan untuk mendaftar online?',
        answer:
          'Secara umum peserta menyiapkan Akte Kelahiran, Kartu Keluarga (KK), dan Pas Foto 3x4 formal. Khusus pendaftar Paket B wajib melampirkan Ijazah SD, dan pendaftar Paket C wajib melampirkan Ijazah SD serta Ijazah SMP. Semua berkas dapat langsung diunggah pada halaman Pendaftaran Online.',
      },
      {
        id: 'faq-5',
        question: 'Bagaimana cara memantau status berkas dan melengkapi dokumen setelah mendaftar?',
        answer:
          'Setelah mengisi formulir di halaman Daftar, Anda akan langsung menerima Kode Pendaftaran unik. Gunakan kode tersebut di halaman Portal Siswa untuk melihat status verifikasi, memperbarui foto profil, melengkapi biodata, maupun mengunggah bukti pembayaran kapan saja.',
      },
    ],
  },
  legal: {
    privacyTitle: 'Kebijakan Privacy',
    privacyHtml: `
      <h2>1. Komitmen Privasi Insan Harapan Indonesia</h2>
      <p>Insan Harapan Indonesia berkomitmen melindungi seluruh data pribadi dan dokumen administratif yang diserahkan oleh calon peserta maupun peserta didik melalui platform online kami.</p>
      <h2>2. Data yang Kami Kumpulkan</h2>
      <p>Data yang dikumpulkan saat pendaftaran meliputi biodata peserta (nama lengkap, tempat & tanggal lahir, NIK, nama ibu kandung, alamat domisili, kontak WhatsApp & email) serta dokumen persyaratan resmi (Akte Kelahiran, Kartu Keluarga, Ijazah sebelumnya, Pas Foto formal, dan Bukti Pembayaran).</p>
      <h2>3. Penggunaan Data</h2>
      <ul>
        <li>Memverifikasi kelengkapan syarat administrasi pendaftaran Program Online Kejar Paket A, B, dan C.</li>
        <li>Memfasilitasi pendataan peserta ujian kesetaraan melalui Lembaga PKBM mitra resmi dinas pendidikan.</li>
        <li>Menghubungi peserta terkait jadwal pembelajaran, pendampingan tutor, dan informasi kelulusan.</li>
      </ul>
      <h2>4. Keamanan & Kontak</h2>
      <p>Kami tidak pernah memperjualbelikan data pribadi peserta kepada pihak ketiga mana pun. Untuk pertanyaan privasi, hubungi kami di <strong>08973301052</strong> atau alamat <strong>Kel. Rangkapan Jaya, Kec. Sawangan, Kota Depok</strong>.</p>
    `,
    termsTitle: 'Terms & Condition',
    termsHtml: `
      <h2>1. Ruang Lingkup Program</h2>
      <p>Insan Harapan Indonesia menyelenggarakan kelas belajar online nonformal setara Paket A (SD/MI), Paket B (SMP/MTs), dan Paket C (SMA/MA) dengan durasi efisien 1 tahun program belajar serta fasilitasi ujian dan ijazah melalui Lembaga PKBM yang bermitra.</p>
      <h2>2. Persyaratan & Keaslian Dokumen</h2>
      <p>Peserta wajib mengisi biodata secara jujur dan mengunggah dokumen persyaratan asli dan jelas terbaca sesuai jenjang yang dipilih (termasuk Ijazah SD untuk Paket B/C dan Ijazah SMP untuk Paket C).</p>
      <h2>3. Biaya Investasi Pendidikan & Promo</h2>
      <p>Tarif promo Gelombang 1 (Rp3.950.000* dari tarif normal Rp8.750.000) berlaku khusus bagi pendaftar pada periode Gelombang 1 sesuai syarat dan ketentuan yang disampaikan oleh admin resmi Insan Harapan Indonesia.</p>
      <h2>4. Hak & Kewajiban Peserta</h2>
      <ul>
        <li>Peserta berhak mendapatkan akses pembelajaran online, e-modul pembelajaran digital, pendampingan tutor berpengalaman, dan fasilitasi ujian kesetaraan.</li>
        <li>Peserta wajib menjaga etika selama proses belajar online serta mengikuti arahan tutor hingga tahapan ujian kesetaraan selesai.</li>
      </ul>
    `,
  },
  footer: {
    shortDescription:
      'Insan Harapan Indonesia adalah kelas belajar online yang menyediakan program pembelajaran nonformal setara Paket A, B, dan C.',
    topBannerTitle: 'Siap Melanjutkan Pendidikan & Membuka Peluang Masa Depan?',
    topBannerSubtitle:
      'Amankan kuota Promo Gelombang 1 sekarang atau konsultasikan jenjang terbaik Anda secara gratis bersama tim kami.',
    topBannerCtaLabel: 'Daftar Online Sekarang',
    addressLabel: 'Alamat',
    address: 'Kel. Rangkapan Jaya, Kec. Sawangan, Kota Depok',
    contactLabel: 'Kontak Kami',
    phoneDisplay: '08973301052',
    whatsappNumber: '08973301052',
    email: 'admin@insanharapan.com',
    privacyLabel: 'Kebijakan Privacy',
    termsLabel: 'Terms & Condition',
    copyrightText: '© Copyright Insan Harapan Indonesia',
  },
  seo: {
    metaTitle: 'Insan Harapan Indonesia – KELAS BELAJAR ONLINE KEJAR PAKET A, B dan C',
    metaDescription:
      'Insan Harapan Indonesia menyediakan program belajar online nonformal setara Paket A (SD), Paket B (SMP), dan Paket C (SMA) fleksibel & efisien 1 tahun dengan tutor berpengalaman dan ijazah resmi mitra PKBM.',
    ogImage: '/images/hero-study.jpg',
    ga4Id: '',
    metaPixelId: '',
    tiktokPixelId: '',
  },
  sectionVisibility: {
    hero: true,
    about: true,
    programs: true,
    requirements: true,
    facilities: true,
    testimonials: true,
    pricing: true,
    qris: true,
    articles: true,
    faq: true,
  },
  sectionOrder: [
    'hero',
    'about',
    'programs',
    'requirements',
    'facilities',
    'testimonials',
    'pricing',
    'qris',
    'articles',
    'faq',
  ],
};

export const DEFAULT_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Panduan Lengkap Kejar Paket C Online Setara SMA untuk Kuliah & Karier',
    slug: 'panduan-lengkap-kejar-paket-c-online-setara-sma',
    category: 'Panduan Program',
    excerpt:
      'Kenali alur belajar online selama 1 tahun, dokumen yang dibutuhkan, serta peluang melanjutkan ke perguruan tinggi dan melamar pekerjaan dengan ijazah kesetaraan resmi.',
    contentHtml: `
      <p>Melanjutkan pendidikan setara SMA kini tidak lagi terhalang jarak maupun jadwal kerja. Melalui <strong>Kelas Belajar Online Kejar Paket C</strong> di Insan Harapan Indonesia, peserta dapat mengikuti pembelajaran terstruktur selama 1 tahun program belajar secara fleksibel.</p>
      <h2>Keunggulan Sistem Belajar Online 1 Tahun</h2>
      <p>Setiap peserta mendapatkan E-Modul Pembelajaran digital yang disusun sesuai standar pendidikan kesetaraan, lengkap dengan pendampingan tutor berpengalaman yang siap menjawab pertanyaan dan membimbing persiapan ujian.</p>
      <h2>Syarat Pendaftaran Paket C</h2>
      <ul>
        <li>Pernah menyelesaikan SMP/MTs/Paket B dengan dokumen ijazah pendukung.</li>
        <li>Memiliki Kartu Keluarga (KK) dan Akte Kelahiran.</li>
        <li>Menyiapkan Pas Foto formal 3x4 untuk keperluan administrasi ujian kesetaraan.</li>
      </ul>
      <p>Setelah menyelesaikan seluruh rangkaian pendampingan, peserta difasilitasi mengikuti ujian kesetaraan melalui lembaga PKBM yang bermitra resmi dengan dinas pendidikan.</p>
    `,
    coverImage: '/images/article-future.jpg',
    coverAlt: 'Lulusan program kesetaraan siap melanjutkan kuliah dan karier',
    author: 'Tim Akademik Insan Harapan',
    status: 'published',
    publishedAt: '2026-12-01',
    metaTitle: 'Panduan Kejar Paket C Online Setara SMA | Insan Harapan Indonesia',
    metaDescription:
      'Pelajari cara mendaftar, syarat dokumen, dan keunggulan Kelas Belajar Online Kejar Paket C 1 tahun di Insan Harapan Indonesia.',
  },
  {
    id: 'art-2',
    title: 'Tips Mengatur Waktu Belajar Online Sambil Bekerja agar Lulus Tepat Waktu',
    slug: 'tips-mengatur-waktu-belajar-online-sambil-bekerja',
    category: 'Tips Belajar',
    excerpt:
      'Banyak peserta Insan Harapan Indonesia sukses menyelesaikan Paket B dan C sambil tetap aktif bekerja penuh waktu. Simak strategi belajar mandiri yang efektif.',
    contentHtml: `
      <p>Salah satu keunggulan terbesar pembelajaran nonformal online adalah kebebasan memilih jam belajar. Namun, konsistensi tetap menjadi kunci utama agar materi terserap sempurna sebelum ujian kesetaraan.</p>
      <h2>1. Sisihkan 30–45 Menit Setiap Hari</h2>
      <p>Gunakan E-Modul digital pada pagi hari sebelum berangkat kerja atau malam hari setelah beristirahat. Belajar rutin berdurasi singkat jauh lebih efektif dibandingkan menumpuk materi sekaligus.</p>
      <h2>2. Manfaatkan Pendampingan Tutor Berpengalaman</h2>
      <p>Jangan ragu mencatat bagian materi yang belum dipahami lalu menanyakannya langsung kepada tutor pendamping. Tutor akan memberikan arahan konsep secara bertahap dan terukur.</p>
      <h2>3. Fokus pada Latihan Pemahaman Konsep</h2>
      <p>Di Insan Harapan Indonesia, proses belajar dirancang untuk membentuk kebiasaan belajar mandiri dan memperdalam konsep inti yang relevan dengan ujian kesetaraan.</p>
    `,
    coverImage: '/images/hero-study.jpg',
    coverAlt: 'Strategi belajar online fleksibel sambil bekerja',
    author: 'Tim Tutor Insan Harapan',
    status: 'published',
    publishedAt: '2026-12-05',
    metaTitle: 'Tips Belajar Online Sambil Bekerja | Insan Harapan Indonesia',
    metaDescription:
      'Cara mengatur waktu belajar mandiri dengan e-modul dan tutor online bagi pekerja yang mengikuti Kejar Paket A, B, atau C.',
  },
  {
    id: 'art-3',
    title: 'Perbedaan Jenjang Paket A, Paket B, dan Paket C serta Syarat Dokumennya',
    slug: 'perbedaan-jenjang-paket-a-paket-b-dan-paket-c',
    category: 'Edukasi Kesetaraan',
    excerpt:
      'Pahami kesetaraan ijazah Paket A (SD/MI), Paket B (SMP/MTs), dan Paket C (SMA/MA) beserta persyaratan berkas yang wajib diunggah saat pendaftaran online.',
    contentHtml: `
      <p>Pendidikan kesetaraan merupakan jalur pendidikan nonformal yang diakui setara dengan pendidikan formal melalui lembaga PKBM yang bermitra resmi dengan dinas pendidikan.</p>
      <h2>Paket A (Setara SD/MI)</h2>
      <p>Ditujukan bagi peserta usia 12 tahun ke atas yang ingin menyelesaikan pendidikan dasar dengan metode ringan dan menyenangkan. Dokumen utama meliputi Kartu Keluarga, Akte Kelahiran, dan Pas Foto 3x4.</p>
      <h2>Paket B (Setara SMP/MTs)</h2>
      <p>Ditujukan bagi peserta yang telah menyelesaikan jenjang SD/MI/Paket A. Selain KK, Akte Kelahiran, dan Pas Foto 3x4, peserta wajib mengunggah dokumen Ijazah SD.</p>
      <h2>Paket C (Setara SMA/MA)</h2>
      <p>Ditujukan bagi peserta yang telah menyelesaikan SMP/MTs/Paket B dan ingin memperluas peluang kuliah maupun karier. Peserta wajib melampirkan Ijazah SD dan Ijazah SMP di samping KK, Akte Kelahiran, dan Pas Foto 3x4.</p>
    `,
    coverImage: '/images/about-study.jpg',
    coverAlt: 'E-modul dan kurikulum kesetaraan Paket A B dan C',
    author: 'Redaksi Insan Harapan Indonesia',
    status: 'published',
    publishedAt: '2026-12-10',
    metaTitle: 'Perbedaan Paket A, B, dan C serta Syaratnya | Insan Harapan Indonesia',
    metaDescription:
      'Ringkasan lengkap jenjang Paket A, B, dan C beserta dokumen pendaftaran resmi di Insan Harapan Indonesia.',
  },
];

export const DEFAULT_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-hero-study',
    name: 'hero-study.jpg',
    url: '/images/hero-study.jpg',
    mimeType: 'image/jpeg',
    size: 185000,
    alt: 'Peserta didik belajar online di Insan Harapan Indonesia',
    createdAt: '2026-12-14T00:00:00.000Z',
  },
  {
    id: 'media-about-study',
    name: 'about-study.jpg',
    url: '/images/about-study.jpg',
    mimeType: 'image/jpeg',
    size: 162000,
    alt: 'E-modul digital dan ruang belajar mandiri',
    createdAt: '2026-12-14T00:00:00.000Z',
  },
  {
    id: 'media-article-future',
    name: 'article-future.jpg',
    url: '/images/article-future.jpg',
    mimeType: 'image/jpeg',
    size: 194000,
    alt: 'Lulusan kesetaraan siap kuliah dan bekerja',
    createdAt: '2026-12-14T00:00:00.000Z',
  },
];
