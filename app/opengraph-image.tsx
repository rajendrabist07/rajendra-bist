import { ImageResponse } from 'next/og';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';
import { getOgFonts } from '@/lib/og-fonts';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = PORTFOLIO_CONFIG.site.ogAlt;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0D12',
          padding: '64px 72px',
          fontFamily: '"Space Grotesk", sans-serif',
          border: '1px solid #1E293B',
        }}
      >
        {/* Top bar: RB monogram + domain */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                backgroundColor: '#111622',
                border: '1.5px solid #334155',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 700,
                color: '#F8FAFC',
                letterSpacing: '-0.5px',
              }}
            >
              RB
            </div>
            <span
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '20px',
                color: '#94A3B8',
                letterSpacing: '0.5px',
              }}
            >
              bistrajendra.com.np
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#111622',
              border: '1px solid #1E293B',
              borderRadius: '8px',
              padding: '8px 16px',
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '2px',
                backgroundColor: '#38BDF8',
              }}
            />
            <span
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '18px',
                color: '#E2E8F0',
              }}
            >
              PORTFOLIO // 2026
            </span>
          </div>
        </div>

        {/* Center: Name, Role, and Vector Architecture Motif */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '720px' }}>
            <div
              style={{
                fontSize: '76px',
                fontWeight: 700,
                color: '#F8FAFC',
                letterSpacing: '-2px',
                lineHeight: 1.05,
              }}
            >
              {PORTFOLIO_CONFIG.identity.name}
            </div>
            <div
              style={{
                fontSize: '36px',
                fontWeight: 700,
                color: '#38BDF8',
                letterSpacing: '-0.5px',
                lineHeight: 1.2,
              }}
            >
              {PORTFOLIO_CONFIG.roleLabel}
            </div>
            <div
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '22px',
                color: '#94A3B8',
                marginTop: '6px',
              }}
            >
              {PORTFOLIO_CONFIG.site.ogStackSummary}
            </div>
          </div>

          {/* Clean architectural blueprint node motif */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              padding: '24px',
              backgroundColor: '#111622',
              border: '1px solid #1E293B',
              borderRadius: '14px',
              width: '290px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '12px 16px',
                backgroundColor: '#0A0D12',
              }}
            >
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '16px', color: '#F8FAFC' }}>
                API // ZOD
              </span>
              <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#38BDF8' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: '2px', height: '16px', backgroundColor: '#334155' }} />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '12px 16px',
                backgroundColor: '#0A0D12',
              }}
            >
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '16px', color: '#F8FAFC' }}>
                PG // RLS
              </span>
              <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#38BDF8' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: '2px', height: '16px', backgroundColor: '#334155' }} />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '12px 16px',
                backgroundColor: '#0A0D12',
              }}
            >
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '16px', color: '#F8FAFC' }}>
                AI // FALLBACK
              </span>
              <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#38BDF8' }} />
            </div>
          </div>
        </div>

        {/* Bottom bar: 3 concise project markers */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #1E293B',
            paddingTop: '24px',
          }}
        >
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '18px',
              color: '#CBD5E1',
            }}
          >
            Nexus AI Workspace · DevGuard AI · Sovereign
          </span>
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '18px',
              color: '#64748B',
            }}
          >
            SHA-PINNED EVIDENCE
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: getOgFonts(),
    }
  );
}
