import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || 'https://tctravelsmysore.com').replace(/\/+$/, '');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const ROUTES = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'TC Travels Mysore | Best Travel Agency, Car Rental & Tour Packages in Mysore',
    description:
      'TC Travels in Mysore, Karnataka offers reliable car rentals, Innova Crysta, Tempo Traveller, bus bookings, professional driver services, and customized South India tour packages.',
  },
  {
    path: '/about',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'About TC Travels Mysore | Trusted Local & Outstation Travel Partner',
    description:
      'Learn about TC Travels in Mysore, Karnataka—our commitment to clean vehicles, experienced chauffeurs, transparent bookings, and dedicated customer support.',
  },
  {
    path: '/vehicles',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Vehicle Rental in Mysore | Cars, Innova Crysta, Tempo Traveller & Bus Rental',
    description:
      'Book Hatchback, Sedan, SUV, MUV, Innova Crysta, 12/17/20-seater Tempo Traveller, Mini Bus, 30/40/50-seater Buses & Luxury Vehicles in Mysore with TC Travels.',
  },
  {
    path: '/driver-services',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Driver Service in Mysore | Hire Local & Outstation Drivers for Your Car',
    description:
      'Have your own car? Hire experienced, verified local and outstation drivers in Mysore for one-day city errands or multi-day South India journeys with TC Travels.',
  },
  {
    path: '/tour-packages',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Mysore Tour Packages | Temple, Honeymoon, Hill Station & Trekking Tours',
    description:
      'Discover Mysore tour packages, Karnataka temple tours, Tirupati trips, Coorg & Ooty honeymoon packages, Munnar, Wayanad, Chikmagalur & Kudremukh trekking trips.',
  },
  {
    path: '/custom-trip-planner',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Custom Trip Planner | Build Your Own Itinerary from Mysore – TC Travels',
    description:
      'Design a personalized travel itinerary from Mysore by choosing your destinations, travel dates, passenger count, and vehicle preferences with TC Travels.',
  },
  {
    path: '/gallery',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Travel & Fleet Gallery | TC Travels Mysore Karnataka',
    description:
      'View TC Travels Mysore fleet categories and scenic South India destinations including Mysore, Coorg, Ooty, Wayanad, Munnar, Kudremukh, and heritage temples.',
  },
  {
    path: '/contact',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Contact TC Travels Mysore | Book Cabs, Drivers & Packages (+91 9741422544)',
    description:
      'Reach TC Travels in Mysore, Karnataka for vehicle bookings, airport transfers, driver enquiries, and tour quotations. Call or WhatsApp +91 9741422544.',
  },
  {
    path: '/privacy-policy',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Privacy Policy | TC Travels Mysore',
    description:
      'Read how TC Travels Mysore collects, uses, and protects customer enquiry details submitted through our website booking forms and WhatsApp.',
  },
  {
    path: '/terms-and-conditions',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Terms and Conditions | TC Travels Mysore',
    description:
      'Review booking enquiry guidelines, quotation confirmation, vehicle usage, and driver service terms for TC Travels Mysore.',
  },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Generate static HTML per route for search engine indexing
for (const route of ROUTES) {
  const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtml(route.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${canonical}" />`,
    );

  if (route.path === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    const routeDir = path.join(distDir, route.path.slice(1));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
  }
}

// Generate sitemap.xml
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

// Update robots.txt with configured siteUrl
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.resolve('public', 'robots.txt'), robotsTxt, 'utf8');

// Copy root index.html to 404.html so SPA routes work on GitHub Pages refresh
fs.copyFileSync(baseHtmlPath, path.join(distDir, '404.html'));

console.log(`Generated ${ROUTES.length} static SEO HTML routes, 404.html, sitemap.xml, and robots.txt.`);

