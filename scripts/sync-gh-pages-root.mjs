import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const rootDir = path.resolve('.');

const rootAssets = path.join(rootDir, 'assets');
fs.rmSync(rootAssets, { recursive: true, force: true });

const copyTargets = [
  'index.html',
  '404.html',
  'favicon.png',
  'apple-touch-icon.png',
  'sitemap.xml',
  'robots.txt',
  'assets',
  'images',
  'about',
  'vehicles',
  'driver-services',
  'tour-packages',
  'custom-trip-planner',
  'gallery',
  'contact',
  'privacy-policy',
  'terms-and-conditions',
  'car-rental-in-mysore-with-driver',
  'innova-crysta-rental-mysore',
  'tempo-traveller-rental-mysore',
  'bus-rental-mysore',
  'driver-for-own-car-mysore',
  'mysore-to-coorg-cab',
  'mysore-to-ooty-taxi',
  'mysore-to-bangalore-airport-cab',
  'mysore-temple-tour-packages',
  'honeymoon-packages-from-mysore',
  'karnataka-trekking-tours-from-mysore',
];

for (const entry of copyTargets) {
  const src = path.join(distDir, entry);
  const dest = path.join(rootDir, entry);
  if (!fs.existsSync(src)) continue;
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

fs.writeFileSync(path.join(rootDir, '.nojekyll'), '', 'utf8');

console.log('Synced all 21 prerendered routes and assets to repository root.');
