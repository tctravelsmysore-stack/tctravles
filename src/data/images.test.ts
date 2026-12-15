import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? sourceFiles(full) : /\.tsx?$/.test(e.name) ? [full] : [];
  });
}

describe('images', () => {
  it('has a file in public/images for every photo the site uses', () => {
    const names = sourceFiles('src').flatMap((f) => fs.readFileSync(f, 'utf8').match(/[a-z0-9-]+\.webp/g) ?? []);
    expect(names.length).toBeGreaterThan(20);
    const photos = names.filter((n) => /^(fleet|place|dest|hero|driver)-/.test(n));
    const all = [...names.filter((n) => /^[a-z]/.test(n)), ...photos.map((n) => n.replace('.webp', '-640.webp'))];
    const missing = [...new Set(all)].filter((n) => !fs.existsSync(path.join('public/images', n)));
    expect(missing).toEqual([]);
  });
});
