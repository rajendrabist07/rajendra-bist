import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PORTFOLIO_CONFIG } from '../src/config/portfolio';

describe('Server HTML Content Integrity (No-JS / Crawler Verification)', () => {
  it('verifies that prerendered server HTML contains all critical content sections', () => {
    const htmlPath = path.resolve(process.cwd(), '.next/server/app/index.html');
    expect(
      fs.existsSync(htmlPath),
      'Production prerendered index.html must exist. Run npm run build before running this test.',
    ).toBe(true);

    const html = fs.readFileSync(htmlPath, 'utf8');

    // 1. Role label & About section paragraphs
    expect(html).toContain(PORTFOLIO_CONFIG.roleLabel);
    expect(html).toContain(PORTFOLIO_CONFIG.bio.aboutParagraphs[0]);
    expect(html).toContain('rajendra.identity.ts');

    // 2. All three project names
    expect(html).toContain('Sovereign');
    expect(html).toContain('DevGuard AI');
    expect(html).toContain('Nexus AI Workspace');

    // 3. Stack group heading
    expect(html).toContain('Backend');

    // 4. Credentials titles
    expect(html).toContain('Full-Stack Web Development');
    expect(html).toContain('Higher Secondary');

    // 5. Contact heading
    expect(html).toContain('Send a role or a problem.');

    // 6. Footer brand & identity
    expect(html).toContain('bistrajendra.com.np');
    expect(html).toContain('Backend-focused Full-Stack Developer building typed applications');
    expect(html).toContain('© 2026 Rajendra Bist');
  });
});
