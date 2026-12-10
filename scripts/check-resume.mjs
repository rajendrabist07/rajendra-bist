import fs from 'node:fs';
import path from 'node:path';
import { PDFParse } from 'pdf-parse';
import { PORTFOLIO_CONFIG } from '../src/config/portfolio.ts';

const resumePath = path.resolve(process.cwd(), 'public/resume/Rajendra_Bist_Full_Stack_Developer.pdf');

if (!fs.existsSync(resumePath)) {
  console.error(`❌ RELEASE BLOCKER: Resume PDF not found at exact path: ${resumePath}`);
  process.exit(1);
}

let text = '';
try {
  const buffer = fs.readFileSync(resumePath);
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  text = result.text || '';
} catch (err) {
  console.error('❌ Error parsing resume PDF:', err.message);
  process.exit(1);
}

const lowerText = text.toLowerCase();

const FORBIDDEN_PATTERNS = [
  { pattern: '1 month', label: 'Contradicts "Available immediately" (found "1 month notice")' },
  { pattern: '15 days', label: 'Contradicts "Available immediately" (found "15 days")' },
  { pattern: 'notice period', label: 'Notice period clause found' },
  { pattern: 'next.js 15', label: 'Outdated version specifier (found "Next.js 15")' },
  { pattern: 'chronicle', label: 'Removed project reference (found "Chronicle")' },
];

const failures = [];

for (const { pattern, label } of FORBIDDEN_PATTERNS) {
  if (lowerText.includes(pattern)) {
    failures.push({ pattern, label });
  }
}

const texPath = path.resolve(process.cwd(), 'resume-v4.tex');
if (fs.existsSync(texPath)) {
  const tex = fs.readFileSync(texPath, 'utf8');
  if (!tex.includes(PORTFOLIO_CONFIG.roleLabel)) {
    failures.push({
      pattern: PORTFOLIO_CONFIG.roleLabel,
      label: `resume-v4.tex does not match PORTFOLIO_CONFIG.roleLabel ("${PORTFOLIO_CONFIG.roleLabel}")`,
    });
  }
  const requiredLinks = [
    PORTFOLIO_CONFIG.identity.email,
    PORTFOLIO_CONFIG.identity.github,
    PORTFOLIO_CONFIG.identity.linkedin,
    'bistrajendra.com.np',
  ];
  for (const link of requiredLinks) {
    if (!tex.includes(link)) {
      failures.push({
        pattern: link,
        label: `resume-v4.tex is missing canonical contact/link "${link}"`,
      });
    }
  }
}

console.log('====================================================');
console.log('RESUME PDF RELEASE PRE-FLIGHT CHECK');
console.log(`Path: ${resumePath}`);
console.log(`Extracted characters: ${text.length}`);
console.log('====================================================\n');

if (failures.length > 0) {
  console.error('❌ RELEASE BLOCKER: Resume PDF contains forbidden/outdated claims:');
  for (const f of failures) {
    console.error(`  - [FAIL] ${f.label}`);
  }
  console.error('\nAction Required: Re-run `node scripts/build-resume.mjs` before release.');
  process.exit(1);
}

console.log('✅ PASS: Resume PDF contains no contradictory notice period claims or outdated version tags.');
process.exit(0);
