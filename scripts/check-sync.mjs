import fs from 'node:fs';
import path from 'node:path';
import {
  BANNED_TERMS,
  PORTFOLIO_CONFIG,
} from '../src/config/portfolio.ts';
import { validatePortfolioConfig } from '../src/config/portfolio-schema.ts';
import { IDENTITY_CODE } from '../lib/shiki-highlight.ts';
import { renderLlmsTxt, renderLlmsFullTxt } from './sync-generated.mjs';

const rootDir = process.cwd();
const failures = [];

// 1. Validate PORTFOLIO_CONFIG schema
try {
  validatePortfolioConfig();
} catch (err) {
  failures.push(`PORTFOLIO_CONFIG schema validation failed: ${err.message}`);
}

// 2. Check generated llms files match PORTFOLIO_CONFIG
const llmsPath = path.join(rootDir, 'public/llms.txt');
const llmsFullPath = path.join(rootDir, 'public/llms-full.txt');

if (!fs.existsSync(llmsPath) || fs.readFileSync(llmsPath, 'utf8') !== renderLlmsTxt()) {
  failures.push('public/llms.txt is out of sync with src/config/portfolio.ts (run node scripts/sync-generated.mjs)');
}
if (!fs.existsSync(llmsFullPath) || fs.readFileSync(llmsFullPath, 'utf8') !== renderLlmsFullTxt()) {
  failures.push('public/llms-full.txt is out of sync with src/config/portfolio.ts (run node scripts/sync-generated.mjs)');
}

// 3. Check public/manifest.json was removed in favor of app/manifest.ts
if (fs.existsSync(path.join(rootDir, 'public/manifest.json'))) {
  failures.push('public/manifest.json still exists; app/manifest.ts is the single source of truth');
}

// 4. Check IDENTITY_CODE reflects PORTFOLIO_CONFIG
if (!IDENTITY_CODE.includes(PORTFOLIO_CONFIG.roleLabel)) {
  failures.push(`IDENTITY_CODE does not contain roleLabel "${PORTFOLIO_CONFIG.roleLabel}"`);
}
if (!IDENTITY_CODE.includes(PORTFOLIO_CONFIG.identity.location)) {
  failures.push(`IDENTITY_CODE does not contain location "${PORTFOLIO_CONFIG.identity.location}"`);
}

// 5. Check SHA-pinned evidence links (no /main/ branch URLs)
for (const cs of PORTFOLIO_CONFIG.caseStudies) {
  for (const ev of cs.evidence) {
    if (!/\/[0-9a-f]{40}\//.test(ev.source)) {
      failures.push(`Evidence link for ${cs.slug} (${ev.label}) is not pinned to a 40-char commit SHA: ${ev.source}`);
    }
    if (ev.source.includes('/main/')) {
      failures.push(`Evidence link for ${cs.slug} (${ev.label}) references /main/: ${ev.source}`);
    }
  }
}

// 6. Check BANNED_TERMS across public & generated files
const FILES_TO_SCAN = [
  'src/config/portfolio.ts',
  'public/llms.txt',
  'public/llms-full.txt',
  'lib/portfolio-context.ts',
  'lib/case-studies.ts',
  'app/docs/openapi.ts',
  'app/docs/features/chat.docs.ts',
  'app/docs/features/contact.docs.ts',
  'README.md',
  'resume-v4.tex',
];

for (const rel of FILES_TO_SCAN) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  let content = fs.readFileSync(full, 'utf8');
  if (rel === 'src/config/portfolio.ts') {
    content = content.replace(/export const BANNED_TERMS = \[[\s\S]*?\] as const;/, '');
  }
  const lower = content.toLowerCase();
  for (const term of BANNED_TERMS) {
    if (lower.includes(term.toLowerCase())) {
      failures.push(`Banned term "${term}" found in ${rel}`);
    }
  }
}

// 7. Check resume-v4.tex role label & links
const texPath = path.join(rootDir, 'resume-v4.tex');
if (fs.existsSync(texPath)) {
  const tex = fs.readFileSync(texPath, 'utf8');
  if (!tex.includes(PORTFOLIO_CONFIG.roleLabel)) {
    failures.push(`resume-v4.tex missing roleLabel "${PORTFOLIO_CONFIG.roleLabel}"`);
  }
  if (!tex.includes(PORTFOLIO_CONFIG.identity.email)) {
    failures.push(`resume-v4.tex missing email "${PORTFOLIO_CONFIG.identity.email}"`);
  }
}

if (failures.length > 0) {
  console.error('❌ SYNC CHECK FAILED:');
  for (const f of failures) {
    console.error(`  - ${f}`);
  }
  process.exit(1);
}

console.log('✅ PASS: Single source of truth, llms*.txt, IDENTITY_CODE, evidence SHAs, and banned-term checks all pass.');
