import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BANNED_TERMS,
  PORTFOLIO_CONFIG,
} from '../src/config/portfolio';
import { validatePortfolioConfig } from '../src/config/portfolio-schema';
import { IDENTITY_CODE } from '../lib/shiki-highlight';
import { PERSONAL, SITE_CONFIG, PROJECTS } from '../content/facts';

describe('Portfolio Single Source of Truth Sync', () => {
  it('validates PORTFOLIO_CONFIG against Zod schema', () => {
    const parsed = validatePortfolioConfig();
    expect(parsed.roleLabel).toBe('Backend-focused Full-Stack Developer');
  });

  it('keeps roleLabel identical across PERSONAL, IDENTITY_CODE, and PORTFOLIO_CONFIG', () => {
    expect(PERSONAL.role).toBe(PORTFOLIO_CONFIG.roleLabel);
    expect(IDENTITY_CODE).toContain(PORTFOLIO_CONFIG.roleLabel);
    expect(SITE_CONFIG.SITE_URL).toBe(PORTFOLIO_CONFIG.site.url);
    expect(PROJECTS.map((p) => p.slug)).toEqual(
      PORTFOLIO_CONFIG.caseStudies.map((c) => c.slug)
    );
  });

  it('pins every evidence source URL to a 40-char commit SHA (never /main/)', () => {
    for (const cs of PORTFOLIO_CONFIG.caseStudies) {
      for (const ev of cs.evidence) {
        expect(ev.source).toMatch(/\/[0-9a-f]{40}\//);
        expect(ev.source).not.toContain('/main/');
      }
    }
  });

  it('contains zero banned terms in PORTFOLIO_CONFIG or generated llms.txt', () => {
    const llms = fs.readFileSync(path.resolve(process.cwd(), 'public/llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(
      path.resolve(process.cwd(), 'public/llms-full.txt'),
      'utf8'
    );
    const configSerialized = JSON.stringify(PORTFOLIO_CONFIG).toLowerCase();

    for (const term of BANNED_TERMS) {
      const lower = term.toLowerCase();
      expect(configSerialized).not.toContain(lower);
      expect(llms.toLowerCase()).not.toContain(lower);
      expect(llmsFull.toLowerCase()).not.toContain(lower);
    }
  });
});
