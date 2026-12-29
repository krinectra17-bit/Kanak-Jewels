import { useEffect } from 'react';
import { STORE_CONFIG } from '../../data/storeConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = '/images/products/royal-multicolour-necklace-set-main.jpg',
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(STORE_CONFIG.brandTitleCase)
      ? title
      : `${title} — ${STORE_CONFIG.brandTitleCase}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');

    const origin = window.location.origin;
    const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;
    const canonicalUrl = `${origin}${canonicalPath}`;

    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'kanak-jewels-structured-data';
    const existing = document.getElementById(scriptId);
    if (jsonLd) {
      const scriptEl = existing ?? document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.textContent = JSON.stringify(jsonLd);
      if (!existing) {
        document.head.appendChild(scriptEl);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, canonicalPath, ogImage, jsonLd]);

  return null;
}
