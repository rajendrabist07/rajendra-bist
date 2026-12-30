#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PORTRAIT_PATH = path.resolve('public/images/rajendra-bist-portrait.png');
const DOCS_SEO_DIR = path.resolve('docs/seo');
fs.mkdirSync(DOCS_SEO_DIR, { recursive: true });

async function createIcoFromPngs(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // 1 = ICO format
  header.writeUInt16LE(count, 4); // Number of images

  let offset = 6 + count * 16;
  const dirEntries = [];

  for (const item of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(item.width >= 256 ? 0 : item.width, 0);
    entry.writeUInt8(item.height >= 256 ? 0 : item.height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(item.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += item.buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((b) => b.buffer)]);
}

async function makeCirclePng(sourceBuffer, size) {
  const circleSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
      `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/>` +
    `</svg>`
  );

  return sharp(sourceBuffer)
    .resize(size, size)
    .ensureAlpha()
    .composite([{ input: circleSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();
}

async function run() {
  console.log('Generating circular full-portrait favicon suite from public/images/rajendra-bist-portrait.png...');

  const meta = await sharp(PORTRAIT_PATH).metadata();
  const width = meta.width ?? 700;
  const height = meta.height ?? 875;

  // Full width square crop centered vertically to preserve head, shoulders, and upper torso
  const side = Math.min(width, height);
  const left = Math.round((width - side) / 2);
  const top = Math.round((height - side) * 0.5);

  console.log(`Source: ${width}x${height} -> full-width square crop: left=${left}, top=${top}, side=${side}`);

  const squareBuffer = await sharp(PORTRAIT_PATH)
    .extract({ left, top, width: side, height: side })
    .toBuffer();

  // 1. Circular PNG favicons (16x16, 32x32, 48x48)
  const b16 = await makeCirclePng(squareBuffer, 16);
  const b32 = await makeCirclePng(squareBuffer, 32);
  const b48 = await makeCirclePng(squareBuffer, 48);

  fs.writeFileSync('public/favicon-16x16.png', b16);
  fs.writeFileSync('public/favicon-32x32.png', b32);
  fs.writeFileSync('public/favicon-48x48.png', b48);
  fs.writeFileSync(path.join(DOCS_SEO_DIR, 'monogram-16.png'), b16);
  fs.writeFileSync(path.join(DOCS_SEO_DIR, 'monogram-32.png'), b32);
  fs.writeFileSync(path.join(DOCS_SEO_DIR, 'monogram-48.png'), b48);

  // 2. Multi-size circular app/favicon.ico and public/favicon.ico
  const icoBuffer = await createIcoFromPngs([
    { width: 16, height: 16, buffer: b16 },
    { width: 32, height: 32, buffer: b32 },
    { width: 48, height: 48, buffer: b48 },
  ]);
  fs.writeFileSync('app/favicon.ico', icoBuffer);
  fs.writeFileSync('public/favicon.ico', icoBuffer);

  // 3. Apple touch icon (180x180 opaque square — iOS applies its own rounded mask)
  const b180Opaque = await sharp(squareBuffer).resize(180, 180).png().toBuffer();
  fs.writeFileSync('app/apple-icon.png', b180Opaque);
  fs.writeFileSync('public/apple-touch-icon.png', b180Opaque);

  // 4. Circular app/icon.png (192x192) & manifest icons
  const b192Circle = await makeCirclePng(squareBuffer, 192);
  const b512Circle = await makeCirclePng(squareBuffer, 512);
  const b512Opaque = await sharp(squareBuffer).resize(512, 512).png().toBuffer();
  fs.writeFileSync('app/icon.png', b192Circle);
  fs.writeFileSync('public/icon-192.png', b192Circle);
  fs.writeFileSync('public/icon-512.png', b512Circle);
  fs.writeFileSync('public/icon-maskable-512.png', b512Opaque);

  console.log('✓ Successfully generated circular full-portrait icons:');
  console.log('  - app/favicon.ico, public/favicon.ico (16, 32, 48 circular)');
  console.log('  - public/favicon-16x16.png, favicon-32x32.png, favicon-48x48.png (circular)');
  console.log('  - app/icon.png, public/icon-192.png (192x192 circular)');
  console.log('  - public/icon-512.png (512x512 circular)');
  console.log('  - app/apple-icon.png, public/apple-touch-icon.png (180x180 opaque for iOS)');
  console.log('  - public/icon-maskable-512.png (512x512 opaque for Android maskable)');
}

run().catch((err) => {
  console.error('Error generating favicons:', err);
  process.exit(1);
});
