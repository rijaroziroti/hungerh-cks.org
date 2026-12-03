/**
 * Generate favicon + logo assets from public/brand/hunger-favicon-source.png
 * Run: npm run brand:icons
 */
import sharp from 'sharp';
import { writeFileSync, readFileSync, mkdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const candidates = [
  path.join(root, 'public/brand/hunger-favicon-source.png'),
  path.join(root, 'public/brand/hunger-favicon-source.jpg'),
  path.join(root, 'public/brand/hunger-favicon-source.jpeg'),
];
const fromEnv = process.env.BRAND_ICON_SOURCE?.trim();
const existing = candidates.filter((p) => existsSync(p));
existing.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
const src = fromEnv || existing[0];

/** Knock out black / near-black JPEG backdrop so the mark is transparent. */
async function loadBrandRaster(inputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = data;
  const w = info.width;
  const h = info.height;

  const isBackground = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // Near-black JPEG export
    if (max < 52) return true;
    if (lum < 58 && chroma < 28) return true;
    // Checkerboard / flat gray-white backdrops (keep saturated logo purple & colored pixels)
    if (chroma < 22 && lum > 115 && lum < 252) return true;
    return false;
  };

  const isDarkBackdrop = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (max < 52) return true;
    if (lum < 58 && max - min < 28) return true;
    return false;
  };

  for (let i = 0; i < px.length; i += 4) {
    const r = px[i];
    const g = px[i + 1];
    const b = px[i + 2];
    if (isDarkBackdrop(r, g, b)) px[i + 3] = 0;
  }

  const idx = (x, y) => (y * w + x) * 4;
  const queue = [];
  for (let x = 0; x < w; x++) {
    queue.push([x, 0], [x, h - 1]);
  }
  for (let y = 0; y < h; y++) {
    queue.push([0, y], [w - 1, y]);
  }
  while (queue.length) {
    const [x, y] = queue.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = idx(x, y);
    if (px[i + 3] === 0) continue;
    if (!isBackground(px[i], px[i + 1], px[i + 2])) continue;
    px[i + 3] = 0;
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  const trimmed = await sharp(px, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .trim({ threshold: 12 })
    .toBuffer();

  return sharp(trimmed).png();
}

if (!src || !existsSync(src)) {
  console.error('Missing brand source. Add public/brand/hunger-favicon-source.png (or .jpg).');
  process.exit(1);
}

const publicDir = path.join(root, 'public');
mkdirSync(path.join(publicDir, 'brand'), { recursive: true });

const normalizedPng = path.join(publicDir, 'brand/hunger-favicon-source.png');
if (path.resolve(src) !== path.resolve(normalizedPng)) {
  await sharp(src).png().toFile(normalizedPng);
}

/** Single Hunger icon set — no duplicate android-chrome / legacy game files. */
const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['favicon-192.png', 192],
  ['favicon-512.png', 512],
];

const brand = await loadBrandRaster(normalizedPng);

for (const [name, size] of sizes) {
  await brand
    .clone()
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(publicDir, name));
}

function pngToIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  for (const png of pngBuffers) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    const meta = Buffer.alloc(16);
    meta[0] = w >= 256 ? 0 : w;
    meta[1] = h >= 256 ? 0 : h;
    meta.writeUInt16LE(1, 4);
    meta.writeUInt16LE(32, 6);
    meta.writeUInt32LE(png.length, 8);
    meta.writeUInt32LE(offset, 12);
    entries.push(meta);
    offset += png.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const p16 = await brand.clone().resize(16, 16, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const p32 = await brand.clone().resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const p48 = await brand.clone().resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
writeFileSync(path.join(publicDir, 'favicon.ico'), pngToIco([p16, p32, p48]));

const png128 = (
  await brand.clone().resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Hunger Hacks">
  <image href="data:image/png;base64,${png128}" width="128" height="128"/>
</svg>
`;
writeFileSync(path.join(publicDir, 'favicon.svg'), svg);
writeFileSync(path.join(publicDir, 'logo.svg'), svg);

writeFileSync(path.join(publicDir, 'favicon.png'), readFileSync(path.join(publicDir, 'favicon-32.png')));

const legacyPublicIcons = [
  'android-chrome-192.png',
  'android-chrome-512.png',
  'favicon.ico.png',
  'logo.png',
];

for (const name of legacyPublicIcons) {
  const file = path.join(publicDir, name);
  if (existsSync(file)) {
    unlinkSync(file);
    console.log('Removed legacy icon', name);
  }
}

await brand
  .clone()
  .resize(240, 72, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(publicDir, 'brand/hunger-wordmark.png'));

console.log('Brand icons generated from', path.relative(root, src));
