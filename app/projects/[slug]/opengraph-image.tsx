import { ImageResponse } from 'next/og';
import { getProjectBySlug, CASE_FILES } from '@/content/projects';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';
import { getOgFonts } from '@/lib/og-fonts';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export function generateStaticParams() {
  return CASE_FILES.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug) || {
    title: 'Architecture Case Study',
    headline: `Production system case study by ${PORTFOLIO_CONFIG.identity.name}`,
    status: 'Live',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL'],
  };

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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#111622',
              border: '1px solid #1E293B',
              borderRadius: '8px',
              padding: '8px 16px',
            }}
          >
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#38BDF8' }} />
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '18px', color: '#E2E8F0' }}>
              CASE STUDY // {project.status.toUpperCase()}
            </span>
          </div>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '18px', color: '#94A3B8' }}>
            {PORTFOLIO_CONFIG.identity.monogram} // bistrajendra.com.np
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '72px',
              fontWeight: 700,
              color: '#F8FAFC',
              letterSpacing: '-1.8px',
              lineHeight: 1.08,
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#CBD5E1',
              lineHeight: 1.35,
              maxWidth: '980px',
            }}
          >
            {project.headline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #1E293B',
            paddingTop: '24px',
          }}
        >
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '18px', color: '#38BDF8' }}>
            {project.stack.slice(0, 4).join(' · ')}
          </span>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '18px', color: '#94A3B8' }}>
            {PORTFOLIO_CONFIG.identity.name} · {PORTFOLIO_CONFIG.roleLabel}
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
