import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const rootDir = path.resolve('.');

// Clean old root assets directory before copying fresh build artifacts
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
];

for (const entry of copyTargets) {
  const src = path.join(distDir, entry);
  const dest = path.join(rootDir, entry);
  if (!fs.existsSync(src)) continue;
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

// Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(rootDir, '.nojekyll'), '', 'utf8');

console.log('Synced dist/ GitHub Pages production files to repository root.');
