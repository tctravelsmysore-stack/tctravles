import { describe, expect, it } from 'vitest';
import { LANDING_EXTRAS } from './landingExtras';
import { LANDING_PAGES } from './landingPages';
import { ROUTE_SEO } from './seoMetadata';

const pages = Object.values(ROUTE_SEO);

describe('SEO text', () => {
  it('gives every page its own title and description', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });

  it.each(pages)('$path fits in a Google result', ({ title, description }) => {
    expect(title.length).toBeLessThanOrEqual(62);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(165);
  });

  it('links landing pages only to pages that exist', () => {
    const broken = LANDING_PAGES.flatMap((p) => p.relatedLinks).filter((l) => !ROUTE_SEO[l.to]);
    expect(broken).toEqual([]);
  });

  it('has the extra details for every landing page', () => {
    expect(LANDING_PAGES.filter((p) => !LANDING_EXTRAS[p.slug]).map((p) => p.slug)).toEqual([]);
  });
});
