import { describe, expect, it } from 'vitest';
import { buildPortfolioAiContext, PORTFOLIO_CONFIG } from '../src/config/portfolio';

describe('AI Assistant Grounding Context (10 Golden Questions)', () => {
  const context = buildPortfolioAiContext();

  it('1. identifies Rajendra role accurately as Backend-focused Full-Stack Developer', () => {
    expect(context).toContain('Role: Backend-focused Full-Stack Developer');
  });

  it('2. states India work authorization under the 1950 Indo-Nepal Treaty', () => {
    expect(context).toContain('1950 Indo-Nepal Treaty');
  });

  it('3. states immediate availability and Delhi NCR / remote preference', () => {
    expect(context).toContain('Available immediately');
    expect(context).toContain('Delhi NCR / remote');
  });

  it('4. includes accurate Nexus AI Workspace stack and built-in deterministic engine', () => {
    expect(context).toContain('Nexus AI Workspace');
    expect(context).toContain('built-in deterministic engine');
    expect(context).not.toContain('Nexus Reasoner');
  });

  it('5. includes accurate DevGuard AI 13 CWE AST + OSV.dev + failover pipeline', () => {
    expect(context).toContain('DevGuard AI');
    expect(context).toContain('13 CWE');
    expect(context).toContain('OSV.dev');
  });

  it('6. includes Sovereign In Development status and PostgreSQL RLS isolation', () => {
    expect(context).toContain('Sovereign');
    expect(context).toContain('In Development');
    expect(context).toContain('FORCE ROW LEVEL SECURITY');
  });

  it('7. includes education details concisely without claiming senior title', () => {
    expect(context).toContain('Full-Stack Web Development Certification');
    expect(context.toLowerCase()).not.toContain('senior engineer');
  });

  it('8. includes verified contact email and GitHub/LinkedIn links', () => {
    expect(context).toContain(PORTFOLIO_CONFIG.identity.email);
    expect(context).toContain(PORTFOLIO_CONFIG.identity.github);
    expect(context).toContain(PORTFOLIO_CONFIG.identity.linkedin);
  });

  it('9. includes known limitations for honest technical Q&A', () => {
    expect(context).toContain('Known Limitations:');
  });

  it('10. refuses to invent experience or unverified claims (strict grounding rule)', () => {
    expect(context).toContain('Never invent metrics, titles, or capabilities');
  });
});
