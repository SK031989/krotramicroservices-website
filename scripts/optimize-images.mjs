import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : target;
  }));
  return files.flat();
}

// Keep originals intact; only switch references when the WebP copy is smaller.
const sources = (await walk(path.join(root, 'src'))).filter(file => /\.(jsx?|css)$/.test(file));
let before = 0;
let after = 0;
const optimized = new Map();
for (const file of sources) {
  const source = await readFile(file, 'utf8');
  for (const match of source.matchAll(/['"]([^'"\n]+\.(?:png|jpe?g|webp))['"]/g)) {
    if (!match[1].startsWith('.')) continue;
    const referenced = path.resolve(path.dirname(file), match[1]);
    if (!referenced.startsWith(path.join(root, 'src', 'assets') + path.sep)) continue;
    const original = referenced.endsWith('.webp')
      ? await findOriginal(referenced) : referenced;
    if (!original || optimized.has(original)) continue;
    const output = original.replace(/\.(png|jpe?g)$/i, '.webp');
    const width = /review-(rakesh|imran)/.test(original) ? 320
      : /review-deepika/.test(original) ? 720
      : /partner-/.test(original) ? 360
      : /assets[\\/]logo[\\/]/.test(original) ? 900 : 1600;
    const buffer = await sharp(original).rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 }).toBuffer();
    const originalSize = (await stat(original)).size;
    if (buffer.length >= originalSize) continue;
    await writeFile(output, buffer);
    optimized.set(original, output);
    before += originalSize;
    after += buffer.length;
  }
}
for (const file of sources) {
  const source = await readFile(file, 'utf8');
  const updated = source.replace(/(['"])([^'"\n]+\.(?:png|jpe?g))\1/g, (match, quote, reference) => {
    const output = optimized.get(path.resolve(path.dirname(file), reference));
    return output ? `${quote}${reference.replace(/\.(png|jpe?g)$/i, '.webp')}${quote}` : match;
  });
  if (source !== updated) await writeFile(file, updated);
}
console.log(`${optimized.size} images: ${(before / 1024 / 1024).toFixed(2)} MB -> ${(after / 1024 / 1024).toFixed(2)} MB (${((1 - after / before) * 100).toFixed(1)}% smaller)`);

async function findOriginal(webp) {
  // cta-background has an unused PNG alternative; the site uses its JPEG original.
  for (const extension of ['.jpg', '.jpeg', '.png']) {
    const candidate = webp.replace(/\.webp$/, extension);
    try { await stat(candidate); return candidate; } catch { /* Try next original format. */ }
  }
}
