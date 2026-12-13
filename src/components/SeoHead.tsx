import { useEffect } from 'react';
import { SITE_CONFIG, SOCIAL_AND_SEO_DEFAULTS } from '../config/siteConfig';
import { ROUTE_SEO } from '../data/seoMetadata';

interface SeoHeadProps {
  path: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ path, schema }: SeoHeadProps) {
  const meta = ROUTE_SEO[path] ?? ROUTE_SEO['/'];
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${meta.path === '/' ? '/' : meta.path}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SOCIAL_AND_SEO_DEFAULTS.ogImagePath}`;

  useEffect(() => {
    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'keywords', meta.keywords);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);

    const existingScript = document.head.querySelector('script[data-tc-schema="true"]');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-tc-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.head.querySelector('script[data-tc-schema="true"]');
      if (s) s.remove();
    };
  }, [meta.title, meta.description, meta.keywords, canonicalUrl, ogImageUrl, schema]);

  return null;
}

