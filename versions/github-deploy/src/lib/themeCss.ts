import type { BodyFontOption, DisplayFontOption, ThemeTokens } from '@/types/site';

const DISPLAY_FONT_STACKS: Record<DisplayFontOption, string> = {
  'Playfair Display': "var(--font-playfair), 'Playfair Display', Georgia, serif",
  'Cormorant Garamond': "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
  Lora: "var(--font-lora), 'Lora', Georgia, serif",
  Montserrat: "var(--font-montserrat), 'Montserrat', system-ui, sans-serif",
  Poppins: "var(--font-poppins), 'Poppins', system-ui, sans-serif",
  'Plus Jakarta Sans': "var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif",
};

const BODY_FONT_STACKS: Record<BodyFontOption, string> = {
  'Plus Jakarta Sans': "var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif",
  Inter: "var(--font-inter), 'Inter', system-ui, sans-serif",
  'DM Sans': "var(--font-dmsans), 'DM Sans', system-ui, sans-serif",
  Poppins: "var(--font-poppins), 'Poppins', system-ui, sans-serif",
  'Nunito Sans': "var(--font-nunito), 'Nunito Sans', system-ui, sans-serif",
};

function hexToRgbChannels(hex: string): string {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return `${r}, ${g}, ${b}`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return `${r}, ${g}, ${b}`;
  }
  return '11, 31, 58';
}

export function buildThemeCssVariables(t: ThemeTokens): Record<string, string> {
  const navAlpha = Math.max(0.1, Math.min(1, t.navbarOpacity / 100));
  const heroOverlayAlpha = Math.max(0, Math.min(1, t.heroOverlayOpacity / 100));
  const glassAlpha = Math.max(0.05, Math.min(1, t.glassCardOpacity / 100));
  const scale = Math.max(85, Math.min(120, Number(t.fontScalePercent) || 100));

  return {
    '--ihi-page-bg': t.pageBg,
    '--ihi-page-bg-alt': t.pageBgAlt,
    '--ihi-surface-bg': t.surfaceBg,
    '--ihi-text-primary': t.textPrimary,
    '--ihi-text-secondary': t.textSecondary,
    '--ihi-text-muted': t.textMuted,
    '--ihi-border-color': t.borderColor,
    '--ihi-accent-gold': t.accentGold,
    '--ihi-accent-gold-hover': t.accentGoldHover,
    '--ihi-font-display': DISPLAY_FONT_STACKS[t.fontDisplay] || DISPLAY_FONT_STACKS['Playfair Display'],
    '--ihi-font-sans': BODY_FONT_STACKS[t.fontSans] || BODY_FONT_STACKS['Plus Jakarta Sans'],
    '--ihi-font-scale': `${scale}%`,

    '--ihi-navbar-bg': `rgba(${hexToRgbChannels(t.navbarBg)}, ${navAlpha})`,
    '--ihi-navbar-scrolled-bg': `rgba(${hexToRgbChannels(t.navbarScrolledBg)}, ${Math.min(0.98, navAlpha + 0.05)})`,
    '--ihi-navbar-blur': `${t.navbarBlurPx}px`,
    '--ihi-navbar-title': t.navbarTitleColor,
    '--ihi-navbar-link': t.navbarLinkColor,
    '--ihi-navbar-link-hover': t.navbarLinkHoverColor,
    '--ihi-navbar-cta-bg': t.navbarCtaBg,
    '--ihi-navbar-cta-text': t.navbarCtaText,
    '--ihi-navbar-cta-border': t.navbarCtaBorder,
    '--ihi-navbar-cta-hover': t.navbarCtaHoverBg,
    '--ihi-drawer-bg': t.mobileDrawerBg,
    '--ihi-drawer-text': t.mobileDrawerText,

    '--ihi-hero-bg-start': t.heroBgStart,
    '--ihi-hero-bg-end': t.heroBgEnd,
    '--ihi-hero-overlay': `rgba(${hexToRgbChannels(t.heroOverlayColor)}, ${heroOverlayAlpha})`,
    '--ihi-hero-eyebrow': t.heroEyebrowColor,
    '--ihi-hero-badge-bg': t.heroBadgeBg,
    '--ihi-hero-badge-text': t.heroBadgeText,
    '--ihi-hero-headline': t.heroHeadlineColor,
    '--ihi-hero-subheadline': t.heroSubheadlineColor,
    '--ihi-hero-primary-bg': t.heroPrimaryBtnBg,
    '--ihi-hero-primary-text': t.heroPrimaryBtnText,
    '--ihi-hero-primary-hover': t.heroPrimaryBtnHoverBg,
    '--ihi-hero-secondary-bg': t.heroSecondaryBtnBg,
    '--ihi-hero-secondary-text': t.heroSecondaryBtnText,
    '--ihi-hero-secondary-border': t.heroSecondaryBtnBorder,
    '--ihi-hero-glass-bg': `rgba(${hexToRgbChannels(t.heroGlassBg)}, 0.72)`,
    '--ihi-hero-glass-border': `rgba(${hexToRgbChannels(t.heroGlassBorder)}, 0.35)`,
    '--ihi-hero-glass-text': t.heroGlassText,

    '--ihi-card-bg': t.cardBg,
    '--ihi-card-hover-bg': t.cardHoverBg,
    '--ihi-card-border': t.cardBorder,
    '--ihi-card-shadow': `0 20px 50px -16px rgba(${hexToRgbChannels(t.cardShadowColor)}, 0.14)`,
    '--ihi-card-icon-bg': t.cardIconBg,
    '--ihi-card-icon-color': t.cardIconColor,
    '--ihi-card-badge-bg': t.cardBadgeBg,
    '--ihi-card-badge-text': t.cardBadgeText,

    '--ihi-glass-bg': `rgba(${hexToRgbChannels(t.glassCardBg)}, ${glassAlpha})`,
    '--ihi-glass-blur': `${t.glassCardBlurPx}px`,
    '--ihi-glass-border': `rgba(${hexToRgbChannels(t.glassCardBorder)}, 0.45)`,
    '--ihi-glass-text': t.glassCardText,

    '--ihi-header-card-bg': t.headerCardBg,
    '--ihi-header-card-text': t.headerCardText,
    '--ihi-header-card-subtext': t.headerCardSubtext,
    '--ihi-header-card-border': t.headerCardBorder,
    '--ihi-footer-card-bg': t.footerCardBg,
    '--ihi-footer-card-text': t.footerCardText,
    '--ihi-footer-card-border': t.footerCardBorder,
    '--ihi-footer-card-btn-bg': t.footerCardBtnBg,
    '--ihi-footer-card-btn-text': t.footerCardBtnText,

    '--ihi-primary-btn-bg': t.primaryBtnBg,
    '--ihi-primary-btn-text': t.primaryBtnText,
    '--ihi-primary-btn-hover': t.primaryBtnHoverBg,
    '--ihi-secondary-btn-bg': t.secondaryBtnBg,
    '--ihi-secondary-btn-text': t.secondaryBtnText,
    '--ihi-secondary-btn-border': t.secondaryBtnBorder,
    '--ihi-wa-btn-bg': t.whatsappBtnBg,
    '--ihi-wa-btn-text': t.whatsappBtnText,
    '--ihi-floating-wa-bg': t.floatingWaBg,
    '--ihi-floating-wa-icon': t.floatingWaIcon,
    '--ihi-floating-wa-pulse': t.floatingWaPulse,
    '--ihi-tab-active-bg': t.tabActiveBg,
    '--ihi-tab-active-text': t.tabActiveText,
    '--ihi-tab-inactive-bg': t.tabInactiveBg,
    '--ihi-tab-inactive-text': t.tabInactiveText,
    '--ihi-faq-header-bg': t.faqHeaderBg,
    '--ihi-faq-header-text': t.faqHeaderText,
    '--ihi-faq-body-bg': t.faqBodyBg,
    '--ihi-faq-body-text': t.faqBodyText,
    '--ihi-faq-border': t.faqBorder,
    '--ihi-input-bg': t.inputBg,
    '--ihi-input-text': t.inputText,
    '--ihi-input-label': t.inputLabel,
    '--ihi-input-border': t.inputBorder,
    '--ihi-input-focus': t.inputFocusRing,
    '--ihi-input-error': t.inputError,

    '--ihi-footer-bg': t.footerBg,
    '--ihi-footer-top-card-bg': t.footerTopCardBg,
    '--ihi-footer-top-card-text': t.footerTopCardText,
    '--ihi-footer-heading': t.footerHeadingColor,
    '--ihi-footer-text': t.footerTextColor,
    '--ihi-footer-link': t.footerLinkColor,
    '--ihi-footer-link-hover': t.footerLinkHoverColor,
    '--ihi-footer-divider': t.footerDividerColor,
    '--ihi-footer-copyright-bg': t.footerCopyrightBg,
    '--ihi-footer-copyright-text': t.footerCopyrightText,
  };
}

export function applyThemeToRoot(theme: ThemeTokens): void {
  if (typeof document === 'undefined') return;
  const vars = buildThemeCssVariables(theme);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}
