import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const svgRaw = fs.readFileSync(path.join(rootDir, 'app/icon.svg'), 'utf8');
// Strip @media block for deterministic dark-tile rasterization, and also make a light-tile variant for preview sheet
const darkSvg = svgRaw.replace(/@media[\s\S]*?<\/style>/, '</style>');
const lightSvg = darkSvg
  .replace('.bg { fill: #0A0D12; }', '.bg { fill: #F8FAFC; }')
  .replace('.frame { stroke: #1E293B; }', '.frame { stroke: #CBD5E1; }')
  .replace('.fg { fill: #F8FAFC; }', '.fg { fill: #0F172A; }')
  .replace('.accent { fill: #38BDF8; }', '.accent { fill: #0284C7; }');

function buildIco(pngBuffersWithSizes) {
  const count = pngBuffersWithSizes.length;
  const headerSize = 6 + count * 16;
  const parts = [];
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(count, 4);
  parts.push(header);

  let offset = headerSize;
  const dirEntries = [];
  for (const { size, buf } of pngBuffersWithSizes) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buf.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffersWithSizes.map((x) => x.buf)]);
}

async function renderSquare(svgStr, size, density = 384) {
  return sharp(Buffer.from(svgStr), { density })
    .resize(size, size, { fit: 'contain' })
    .png()
    .toBuffer();
}

async function main() {
  const brandDir = path.join(rootDir, 'docs/brand');
  fs.mkdirSync(brandDir, { recursive: true });

  const buf16 = await renderSquare(darkSvg, 16, 256);
  const buf32 = await renderSquare(darkSvg, 32, 256);
  const buf48 = await renderSquare(darkSvg, 48, 256);
  const buf180 = await sharp(Buffer.from(darkSvg), { density: 384 })
    .resize(180, 180)
    .flatten({ background: '#0A0D12' })
    .png()
    .toBuffer();
  const buf192 = await renderSquare(darkSvg, 192, 384);
  const buf512 = await renderSquare(darkSvg, 512, 512);

  // Maskable 512: opaque #0A0D12 canvas with 80% safe zone (410x410 centered)
  const inner410 = await renderSquare(darkSvg, 410, 512);
  const bufMaskable512 = await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 10, g: 13, b: 18, alpha: 1 },
    },
  })
    .composite([{ input: inner410, gravity: 'center' }])
    .png()
    .toBuffer();

  const icoBuf = buildIco([
    { size: 16, buf: buf16 },
    { size: 32, buf: buf32 },
    { size: 48, buf: buf48 },
  ]);

  // Write production app/ and public/ assets
  fs.writeFileSync(path.join(rootDir, 'app/favicon.ico'), icoBuf);
  fs.writeFileSync(path.join(rootDir, 'app/icon.png'), buf48);
  fs.writeFileSync(path.join(rootDir, 'app/apple-icon.png'), buf180);
  fs.writeFileSync(path.join(rootDir, 'public/icon-192.png'), buf192);
  fs.writeFileSync(path.join(rootDir, 'public/icon-512.png'), buf512);
  fs.writeFileSync(path.join(rootDir, 'public/icon-maskable-512.png'), bufMaskable512);

  // Write verification renders to docs/brand/
  fs.writeFileSync(path.join(brandDir, 'favicon-16.png'), buf16);
  fs.writeFileSync(path.join(brandDir, 'favicon-32.png'), buf32);
  fs.writeFileSync(path.join(brandDir, 'favicon-48.png'), buf48);
  fs.writeFileSync(path.join(brandDir, 'favicon-180.png'), buf180);

  // Magnified preview sheet (dark & light side-by-side at 4x/2x scale)
  const light180 = await renderSquare(lightSvg, 180, 384);
  const mag16 = await sharp(buf16).resize(64, 64, { kernel: 'nearest' }).png().toBuffer();
  const mag32 = await sharp(buf32).resize(96, 96, { kernel: 'nearest' }).png().toBuffer();
  const mag48 = await sharp(buf48).resize(128, 128, { kernel: 'nearest' }).png().toBuffer();

  const sheet = await sharp({
    create: {
      width: 820,
      height: 300,
      channels: 4,
      background: { r: 24, g: 28, b: 36, alpha: 1 },
    },
  })
    .composite([
      { input: mag16, left: 32, top: 118 },
      { input: mag32, left: 128, top: 102 },
      { input: mag48, left: 256, top: 86 },
      { input: buf180, left: 416, top: 60 },
      { input: light180, left: 616, top: 60 },
    ])
    .png()
    .toBuffer();

  fs.writeFileSync(path.join(brandDir, 'favicon-sheet.png'), sheet);
  console.log('✅ Generated all favicon, apple-icon, PWA icons, and docs/brand/favicon-*.png renders.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
