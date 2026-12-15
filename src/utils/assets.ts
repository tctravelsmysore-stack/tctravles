/**
 * Resolves static asset URLs from `public/` safely across both root domains (`/`)
 * and subpath deployments such as GitHub Pages (`/tctravles/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * `src`, `srcSet` and `sizes` for a photo. Phones load the small `-640` copy made by
 * `scripts/make-small-images.py`, which keeps pages quick on mobile data.
 */
export function photo(url: string, sizes: string) {
  return { src: url, srcSet: `${url.replace(/\.webp$/, '-640.webp')} 640w, ${url} 1200w`, sizes };
}
