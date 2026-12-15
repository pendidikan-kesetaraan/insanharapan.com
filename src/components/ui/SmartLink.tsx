'use client';

import React from 'react';

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

/**
 * Resolves internal routes & hash anchors reliably across:
 * - GitHub Pages with basePath containing dots (e.g. /insanharapan.com/)
 * - Custom domains (basePath = "")
 * - VPS Cloud self-hosted server
 *
 * Avoids Next.js 15 static-export basePath soft-navigation bugs when basePath
 * contains a dot (such as /insanharapan.com) and smoothly scrolls same-page hashes.
 */
export function resolveAppHref(rawHref: string): string {
  if (!rawHref) return '/';
  if (
    rawHref.startsWith('http://') ||
    rawHref.startsWith('https://') ||
    rawHref.startsWith('mailto:') ||
    rawHref.startsWith('tel:')
  ) {
    return rawHref;
  }

  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

  // Pure hash like "#tentang" -> "<basePath>/#tentang"
  if (rawHref.startsWith('#')) {
    return `${basePath}/${rawHref}`;
  }

  // Split path, query, and hash
  const hashIdx = rawHref.indexOf('#');
  const hashPart = hashIdx >= 0 ? rawHref.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;

  const queryIdx = withoutHash.indexOf('?');
  const queryPart = queryIdx >= 0 ? withoutHash.slice(queryIdx) : '';
  let pathPart = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  if (!pathPart.startsWith('/')) pathPart = `/${pathPart}`;
  if (basePath && pathPart.startsWith(basePath)) {
    pathPart = pathPart.slice(basePath.length) || '/';
  }

  // Ensure trailing slash for static-export directory pages (e.g. /daftar/ instead of /daftar)
  const isHome = pathPart === '/' || pathPart === '';
  const normalizedPath = isHome
    ? '/'
    : pathPart.endsWith('/')
      ? pathPart
      : `${pathPart}/`;

  return `${basePath}${normalizedPath}${queryPart}${hashPart}`;
}

function isCurrentlyOnHomePage(): boolean {
  if (typeof window === 'undefined') return false;
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
  const current = window.location.pathname.replace(/\/$/, '') || '/';
  const homePath = basePath || '/';
  return current === homePath || current === `${basePath}/index.html`;
}

export function SmartLink({ href, onClick, children, ...rest }: SmartLinkProps) {
  const resolved = resolveAppHref(href);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Handle smooth scroll when clicking a home hash anchor while already on Home
    const hashIdx = resolved.indexOf('#');
    if (hashIdx >= 0) {
      const targetHash = resolved.slice(hashIdx + 1);
      const pathBeforeHash = resolved.slice(0, hashIdx).replace(/\/$/, '') || '/';
      const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '') || '/';

      if ((pathBeforeHash === basePath || pathBeforeHash === '/') && isCurrentlyOnHomePage()) {
        const el = document.getElementById(targetHash);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', `#${targetHash}`);
        }
      }
    }
  };

  return (
    <a href={resolved} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
