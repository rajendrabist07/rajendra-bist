import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';
import { getOgFonts } from '@/lib/og-fonts';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = PORTFOLIO_CONFIG.site.ogAlt;

function getPortraitDataUri(): string {
  const pngPath = path.join(process.cwd(), 'public/images/rajendra-bist-portrait.png');
  const buf = fs.readFileSync(pngPath);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

export default async function Image() {
  const portraitSrc = getPortraitDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#0A0D12',
          padding: '64px 72px',
          fontFamily: '"Space Grotesk", sans-serif',
          border: '1px solid #1E293B',
        }}
      >
        {/* Left Column: Domain, Name, Role */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: '680px',
            gap: '20px',
          }}
        >
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '22px',
              color: '#38BDF8',
              letterSpacing: '0.4px',
            }}
          >
            bistrajendra.com.np
          </span>

          <div
            style={{
              fontSize: '68px',
              fontWeight: 700,
              color: '#F4F7FA',
              lineHeight: 1.05,
              letterSpacing: '-1.5px',
            }}
          >
            {PORTFOLIO_CONFIG.identity.name}
          </div>

          <div
            style={{
              fontSize: '30px',
              fontWeight: 700,
              color: '#B4C0D4',
              lineHeight: 1.25,
            }}
          >
            {PORTFOLIO_CONFIG.roleLabel}
          </div>
        </div>

        {/* Right Column: Portrait (PNG) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px',
            borderRadius: '10px',
            backgroundColor: '#111622',
            border: '1px solid #1E293B',
          }}
        >
          <img
            src={portraitSrc}
            alt={PORTFOLIO_CONFIG.identity.name}
            width={320}
            height={400}
            style={{
              width: '320px',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '6px',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: getOgFonts(),
    }
  );
}
