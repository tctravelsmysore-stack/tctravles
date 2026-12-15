import { useEffect } from 'react';
import { SITE_CONFIG, SOCIAL_AND_SEO_DEFAULTS, canonicalUrl as getCanonicalUrl } from '../config/siteConfig';
import { ROUTE_SEO } from '../data/seoMetadata';

interface SeoHeadProps {
  path: string;
  customTitle?: string;
  customDescription?: string;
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

export function SeoHead({ path, customTitle, customDescription, schema }: SeoHeadProps) {
  const meta = ROUTE_SEO[path] ?? ROUTE_SEO['/'];
  const title = customTitle || meta.title;
  const description = customDescription || meta.description;
  const canonicalUrl = getCanonicalUrl(meta.path);
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SOCIAL_AND_SEO_DEFAULTS.ogImagePath}`;

  useEffect(() => {
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);

    // Prerendered pages can contain several schema blocks; leaving any behind would duplicate them.
    document.head.querySelectorAll('script[data-tc-schema="true"]').forEach((el) => el.remove());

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
  }, [title, description, canonicalUrl, ogImageUrl, schema]);

  return null;
}
