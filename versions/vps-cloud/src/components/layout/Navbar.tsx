'use client';

import React, { useEffect, useState } from 'react';
import { GraduationCap, Menu, ShieldCheck, UserCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '@/context/SiteContext';
import { trackConversionEvent } from '@/lib/tracking';
import { SmartLink } from '@/components/ui/SmartLink';

export function Navbar() {
  const { config, resolveAssetUrl } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const logoSrc = config.header.logoUrl ? resolveAssetUrl(config.header.logoUrl) : '';

  return (
    <>
      <header
        className="sticky top-0 z-40 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'var(--ihi-navbar-scrolled-bg)' : 'var(--ihi-navbar-bg)',
          backdropFilter: 'blur(var(--ihi-navbar-blur))',
          WebkitBackdropFilter: 'blur(var(--ihi-navbar-blur))',
          borderBottom: '1px solid rgba(201, 162, 77, 0.22)',
        }}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <SmartLink href="/" className="group flex min-w-0 items-center gap-3">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={config.header.logoAlt || config.header.brandTitle}
                className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-white/20"
              />
            ) : (
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: 'rgba(201, 162, 77, 0.16)',
                  border: '1px solid rgba(201, 162, 77, 0.45)',
                  color: 'var(--ihi-accent-gold)',
                }}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
            )}
            <div className="min-w-0">
              <div
                className="truncate text-base font-bold tracking-tight sm:text-lg"
                style={{
                  color: 'var(--ihi-navbar-title)',
                  fontFamily: 'var(--ihi-font-header-brand)',
                }}
              >
                {config.header.brandTitle}
              </div>
              <div
                className="hidden truncate text-[11px] font-medium tracking-wide opacity-80 sm:block"
                style={{
                  color: 'var(--ihi-navbar-link)',
                  fontFamily: 'var(--ihi-font-header-subtitle)',
                }}
              >
                {config.header.brandSubtitle}
              </div>
            </div>
          </SmartLink>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Navigasi Utama">
            {config.header.navItems.map((item) => (
              <SmartLink
                key={item.id}
                href={item.href}
                className="cursor-pointer whitespace-nowrap text-sm font-medium transition-colors duration-200 hover:opacity-100"
                style={{
                  color: 'var(--ihi-navbar-link)',
                  fontFamily: 'var(--ihi-font-header-menu)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--ihi-navbar-link-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ihi-navbar-link)';
                }}
              >
                {item.label}
              </SmartLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <SmartLink
              href="/portal-siswa"
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                color: 'var(--ihi-navbar-link)',
                border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.06)',
                fontFamily: 'var(--ihi-font-header-cta)',
              }}
            >
              <UserCircle2 className="h-4 w-4" />
              {config.header.portalButtonLabel}
            </SmartLink>
            <SmartLink
              href={config.header.ctaButtonHref}
              onClick={() => trackConversionEvent('InitiateCheckout', { source: 'navbar_cta' })}
              className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold tracking-wide shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--ihi-navbar-cta-bg)',
                color: 'var(--ihi-navbar-cta-text)',
                border: '1px solid var(--ihi-navbar-cta-border)',
                fontFamily: 'var(--ihi-font-header-cta)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ihi-navbar-cta-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ihi-navbar-cta-bg)';
              }}
            >
              {config.header.ctaButtonLabel}
            </SmartLink>
            <SmartLink
              href="/admin"
              title="Dashboard Admin"
              aria-label="Dashboard Admin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors"
              style={{
                color: 'var(--ihi-navbar-link)',
                border: '1px solid rgba(255,255,255,0.14)',
                backgroundColor: 'rgba(255,255,255,0.04)',
              }}
            >
              <ShieldCheck className="h-4 w-4" />
            </SmartLink>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Buka Menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl lg:hidden"
            style={{
              color: 'var(--ihi-navbar-title)',
              border: '1px solid rgba(255,255,255,0.2)',
              backgroundColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col justify-between p-6 shadow-2xl"
              style={{
                backgroundColor: 'var(--ihi-drawer-bg)',
                color: 'var(--ihi-drawer-text)',
                borderLeft: '1px solid rgba(201,162,77,0.28)',
              }}
            >
              <div>
                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                  <span
                    className="text-lg font-bold"
                    style={{ fontFamily: 'var(--ihi-font-header-brand)' }}
                  >
                    {config.header.brandTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Tutup Menu"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div
                  className="flex flex-col gap-1.5"
                  style={{ fontFamily: 'var(--ihi-font-header-menu)' }}
                >
                  {config.header.navItems.map((item) => (
                    <SmartLink
                      key={item.id}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-white/10"
                    >
                      {item.label}
                    </SmartLink>
                  ))}
                  <SmartLink
                    href="/portal-siswa"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-2 flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold"
                    style={{ fontFamily: 'var(--ihi-font-header-cta)' }}
                  >
                    <UserCircle2 className="h-4 w-4" />
                    {config.header.portalButtonLabel}
                  </SmartLink>
                  <SmartLink
                    href="/admin"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm opacity-80"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Dashboard Admin
                  </SmartLink>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <SmartLink
                  href={config.header.ctaButtonHref}
                  onClick={() => {
                    setDrawerOpen(false);
                    trackConversionEvent('InitiateCheckout', { source: 'mobile_drawer_cta' });
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl px-5 py-3 text-center text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--ihi-navbar-cta-bg)',
                    color: 'var(--ihi-navbar-cta-text)',
                    fontFamily: 'var(--ihi-font-header-cta)',
                  }}
                >
                  {config.header.ctaButtonLabel}
                </SmartLink>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
