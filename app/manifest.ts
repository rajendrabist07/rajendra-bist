import type { MetadataRoute } from 'next';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PORTFOLIO_CONFIG.identity.name} — ${PORTFOLIO_CONFIG.roleLabel}`,
    short_name: PORTFOLIO_CONFIG.identity.name,
    description: PORTFOLIO_CONFIG.site.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    categories: ['productivity', 'portfolio'],
  };
}
