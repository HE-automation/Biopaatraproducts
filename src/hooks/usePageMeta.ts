import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function resolveCanonicalOrigin(): string | null {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (configured && /^https:\/\/[^/]+/i.test(configured) && !configured.includes('YOURDOMAIN')) {
    return configured.replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined') {
    const { protocol, hostname, origin } = window.location;
    const isPreviewOrLocal =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.vercel.app') ||
      hostname.endsWith('.run.app');
    if (protocol === 'https:' && !isPreviewOrLocal) {
      return origin.replace(/\/+$/, '');
    }
  }

  return null;
}

export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const canonicalOrigin = resolveCanonicalOrigin();
    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (canonicalOrigin) {
      const canonicalUrl = `${canonicalOrigin}${pathname === '/' ? '/' : pathname}`;
      upsertMeta('property', 'og:url', canonicalUrl);
      if (existingCanonical) {
        existingCanonical.setAttribute('href', canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', canonicalUrl);
        document.head.appendChild(link);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }
  }, [title, description, pathname]);
}
