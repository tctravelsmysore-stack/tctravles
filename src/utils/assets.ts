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
