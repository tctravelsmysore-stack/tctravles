import fs from 'node:fs';
import path from 'node:path';

// Copies everything in dist/ to the repository root, which GitHub Pages can serve directly.
const distDir = path.resolve('dist');
const rootDir = path.resolve('.');

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('dist/index.html not found. Run npm run build first.');
  process.exit(1);
}

const entries = fs.readdirSync(distDir);
for (const entry of entries) {
  const dest = path.join(rootDir, entry);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(path.join(distDir, entry), dest, { recursive: true });
}

fs.writeFileSync(path.join(rootDir, '.nojekyll'), '', 'utf8');

console.log(`Synced ${entries.length} files and folders from dist/ to the repository root.`);
