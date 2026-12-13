import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const baseHtmlPath = path.join(distDir, 'index.html');

// Rename index.dev.html -> index.html if Vite emitted index.dev.html
const devHtmlOut = path.join(distDir, 'index.dev.html');
if (fs.existsSync(devHtmlOut)) {
  fs.renameSync(devHtmlOut, baseHtmlPath);
}

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
if (!fs.existsSync(ssrEntryPath)) {
  console.error('dist-ssr/entry-server.js not found. Run vite build --ssr first.');
  process.exit(1);
}

const { renderRoute } = await import(pathToFileURL(ssrEntryPath).href);

const DEFAULT_SITE_URL = 'https://tctravelsmysore-stack.github.io/tctravles';
const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
const basePath = process.env.VITE_BASE_PATH || '/';
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/vehicles', priority: '0.9', changefreq: 'weekly' },
  { path: '/driver-services', priority: '0.9', changefreq: 'weekly' },
  { path: '/tour-packages', priority: '0.9', changefreq: 'weekly' },
  { path: '/custom-trip-planner', priority: '0.8', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
  // 11 Dedicated SEO Service & Route Landing Pages
  { path: '/car-rental-in-mysore-with-driver', priority: '0.9', changefreq: 'weekly' },
  { path: '/innova-crysta-rental-mysore', priority: '0.9', changefreq: 'weekly' },
  { path: '/tempo-traveller-rental-mysore', priority: '0.9', changefreq: 'weekly' },
  { path: '/bus-rental-mysore', priority: '0.9', changefreq: 'weekly' },
  { path: '/driver-for-own-car-mysore', priority: '0.9', changefreq: 'weekly' },
  { path: '/mysore-to-coorg-cab', priority: '0.9', changefreq: 'weekly' },
  { path: '/mysore-to-ooty-taxi', priority: '0.9', changefreq: 'weekly' },
  { path: '/mysore-to-bangalore-airport-cab', priority: '0.9', changefreq: 'weekly' },
  { path: '/mysore-temple-tour-packages', priority: '0.9', changefreq: 'weekly' },
  { path: '/honeymoon-packages-from-mysore', priority: '0.9', changefreq: 'weekly' },
  { path: '/karnataka-trekking-tours-from-mysore', priority: '0.9', changefreq: 'weekly' },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const ogImageUrl = `${siteUrl}/images/hero-mysore.webp`;

for (const route of ROUTES) {
  const { appHtml, title, description, schemas } = renderRoute(route.path, basePath);
  const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  const schemaTags = schemas
    .map(
      (s) =>
        `<script type="application/ld+json" data-tc-schema="true">${JSON.stringify(s)}</script>`,
    )
    .join('\n    ');

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/i,
      `<meta property="og:image" content="${ogImageUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
      `<meta name="twitter:image" content="${ogImageUrl}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  if (schemaTags) {
    html = html.replace('</head>', `    ${schemaTags}\n  </head>`);
  }

  if (route.path === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    const routeDir = path.join(distDir, route.path.slice(1));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
  }
}

// Clean up temporary SSR build folder
fs.rmSync(ssrDir, { recursive: true, force: true });

// Generate sitemap.xml using consistent verified domain
const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.resolve('public', 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.resolve('public', 'robots.txt'), robotsTxt, 'utf8');

// Copy root index.html to 404.html so SPA routes resolve on GitHub Pages refresh
fs.copyFileSync(baseHtmlPath, path.join(distDir, '404.html'));

console.log(`Prerendered ${ROUTES.length} full React SSR routes, 404.html, sitemap.xml, and robots.txt.`);
