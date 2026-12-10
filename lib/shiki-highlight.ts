import { codeToHtml } from 'shiki';
import { PORTFOLIO_CONFIG } from '../src/config/portfolio.ts';

export interface Engineer {
  role: string;
  location: string;
  timezone: string;
  open: boolean;
  availability: string;
  focus: readonly string[];
  workAuth: string;
}

export const IDENTITY_SPEC = {
  role: PORTFOLIO_CONFIG.identity.roleLabel,
  location: PORTFOLIO_CONFIG.identity.location,
  timezone: PORTFOLIO_CONFIG.identity.timezone,
  open: true,
  availability: PORTFOLIO_CONFIG.identity.availability.noticePeriod,
  focus: PORTFOLIO_CONFIG.bio.identityFocus,
  workAuth: 'India (1950 Indo-Nepal Treaty)',
} satisfies Engineer;

export const IDENTITY_CODE = `const rajendra = {
  role: "${IDENTITY_SPEC.role}",
  location: "${IDENTITY_SPEC.location}",
  timezone: "${IDENTITY_SPEC.timezone}",
  open: ${IDENTITY_SPEC.open},
  availability: "${IDENTITY_SPEC.availability}",
  focus: ${JSON.stringify(IDENTITY_SPEC.focus)},
  workAuth: "${IDENTITY_SPEC.workAuth}",
} satisfies Engineer;`;

/**
 * Generates highlighted HTML at build time with dual themes.
 * Ships ZERO client JS for syntax highlighting.
 */
export async function getIdentityBlockHtml(): Promise<{ html: string; code: string }> {
  const html = await codeToHtml(IDENTITY_CODE, {
    lang: 'typescript',
    themes: {
      dark: 'github-dark-default',
      light: 'github-light-default',
    },
    defaultColor: false,
  });

  return { html, code: IDENTITY_CODE };
}
