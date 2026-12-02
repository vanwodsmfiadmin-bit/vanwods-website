// Makes smaller copies of uploaded photos so the site loads fast on mobile data.
// Runs automatically before every build. Originals are never changed.
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'public/uploads';
const OUT = 'public/uploads/_web';
const WIDTH = 1400;

async function walk(dir) {
  let files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files = files.concat(await walk(p));
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) files.push(p);
  }
  return files;
}

const files = await walk(SRC).catch(() => []);
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\.[^.]+$/, '.webp');
  const out = path.join(OUT, rel);
  try {
    const [a, b] = await Promise.all([stat(f), stat(out).catch(() => null)]);
    if (b && b.mtimeMs >= a.mtimeMs) continue;
    await mkdir(path.dirname(out), { recursive: true });
    await sharp(f).rotate().resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    console.log('resized', f);
  } catch (err) {
    console.warn('could not resize', f, err.message);
  }
}
