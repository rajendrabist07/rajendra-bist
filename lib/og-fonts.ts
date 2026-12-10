import fs from 'node:fs';
import path from 'node:path';

let cachedFonts:
  | Array<{ name: string; data: ArrayBuffer; style: 'normal'; weight: 400 | 700 }>
  | null = null;

export function getOgFonts() {
  if (cachedFonts) return cachedFonts;
  const fontsDir = path.join(process.cwd(), 'app/fonts');
  const spaceGrotesk = fs.readFileSync(path.join(fontsDir, 'space-grotesk-bold.woff'));
  const jetbrainsMono = fs.readFileSync(path.join(fontsDir, 'jetbrains-mono-regular.woff'));

  cachedFonts = [
    {
      name: 'Space Grotesk',
      data: spaceGrotesk.buffer.slice(
        spaceGrotesk.byteOffset,
        spaceGrotesk.byteOffset + spaceGrotesk.byteLength
      ),
      style: 'normal',
      weight: 700,
    },
    {
      name: 'JetBrains Mono',
      data: jetbrainsMono.buffer.slice(
        jetbrainsMono.byteOffset,
        jetbrainsMono.byteOffset + jetbrainsMono.byteLength
      ),
      style: 'normal',
      weight: 400,
    },
  ];
  return cachedFonts;
}
