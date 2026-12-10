import fs from 'node:fs';
import path from 'node:path';
import { PORTFOLIO_CONFIG } from '../src/config/portfolio.ts';
import { SKILLS } from '../content/facts.ts';

const rootDir = process.cwd();

export function renderLlmsTxt() {
  const { identity, site, caseStudies } = PORTFOLIO_CONFIG;
  const lines = [
    `# ${identity.name} — ${identity.roleLabel}`,
    '',
    `> ${identity.roleLabel} based in ${identity.location} (${identity.workAuth.summary}; open to ${identity.availability.location}). ${site.description}`,
    '',
    `- Canonical Portfolio: ${site.url}`,
    `- Full AI Index: ${site.url}/llms-full.txt`,
    `- Resume (PDF): ${site.url}${identity.resumeUrl}`,
    `- GitHub: ${identity.github}`,
    `- LinkedIn: ${identity.linkedin}`,
    `- Email: ${identity.email}`,
    '',
    '## Featured Projects',
    '',
    ...caseStudies.map(
      (cs) =>
        `- [${cs.title}](${site.url}${cs.links.caseStudy}): ${cs.headline} (Live: ${cs.links.live} | Repo: ${cs.links.code})`
    ),
    '',
    '## Key Portfolio Routes',
    '',
    `- [Projects & Case Files](${site.url}/projects): Architectural breakdowns, trade-offs, and verified GitHub source links.`,
    `- [Engineering Blog](${site.url}/blog): Technical notes on pgvector tradeoffs, multi-model LLM fallback routing, and AST-based PR review.`,
    `- [OpenAPI Spec](${site.url}/api/v1/docs): Interactive API documentation for portfolio endpoints.`,
    '',
  ];
  return lines.join('\n');
}

export function renderLlmsFullTxt() {
  const { identity, site, bio, caseStudies, education, faqs } = PORTFOLIO_CONFIG;
  const lines = [
    `# ${identity.name} — ${identity.roleLabel} (Full Technical Index)`,
    '',
    `> ${bio.heroPitch}`,
    '',
    '## Identity & Availability',
    `- Name: ${identity.name}`,
    `- Role: ${identity.roleLabel}`,
    `- Location: ${identity.location} (${identity.timezone})`,
    `- Availability: ${identity.availability.formatted}`,
    `- Work Authorization: ${identity.workAuth.summary}`,
    `- Portfolio: ${site.url}`,
    `- Resume PDF: ${site.url}${identity.resumeUrl}`,
    `- GitHub: ${identity.github}`,
    `- LinkedIn: ${identity.linkedin}`,
    `- Email: ${identity.email}`,
    '',
    '## Engineering Overview',
    ...bio.aboutParagraphs.map((p) => p),
    '',
    '## Shipped Projects & Architecture',
    '',
  ];

  for (const cs of caseStudies) {
    lines.push(`### ${cs.title} (${cs.status} · ${cs.timeframe})`);
    lines.push(`- Summary: ${cs.summary}`);
    lines.push(`- Problem: ${cs.problem}`);
    lines.push(`- Key Decision (${cs.decision.title}): ${cs.decision.description}`);
    lines.push(`- Trade-off: ${cs.decision.tradeoff}`);
    lines.push(`- Stack: ${cs.stack.join(', ')}`);
    lines.push(`- Live Demo: ${cs.links.live}`);
    lines.push(`- GitHub Repository: ${cs.links.code}`);
    lines.push(`- Case Study: ${site.url}${cs.links.caseStudy}`);
    lines.push('- Known Limitations:');
    for (const lim of cs.knownLimitations) {
      lines.push(`  - ${lim}`);
    }
    lines.push('- Pinned Source Evidence:');
    for (const ev of cs.evidence) {
      lines.push(`  - ${ev.label}: ${ev.value} (${ev.source})`);
    }
    lines.push('');
  }

  lines.push('## Technical Skills');
  lines.push('');
  for (const cat of SKILLS) {
    lines.push(`- **${cat.category}**: ${cat.items.join(', ')}`);
  }
  lines.push('');

  lines.push('## Education');
  lines.push('');
  for (const ed of education) {
    lines.push(`- ${ed.degree} — ${ed.institution} (${ed.period})`);
  }
  lines.push('');

  lines.push('## Frequently Asked Questions');
  lines.push('');
  for (const item of faqs) {
    lines.push(`### ${item.question}`);
    lines.push(item.answer);
    lines.push('');
  }

  return lines.join('\n');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isMain) {
  fs.writeFileSync(path.join(rootDir, 'public/llms.txt'), renderLlmsTxt(), 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public/llms-full.txt'), renderLlmsFullTxt(), 'utf8');
  console.log('✅ Generated public/llms.txt and public/llms-full.txt from src/config/portfolio.ts');
}
