import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IdentityBlock from '@/components/ui/IdentityBlock';
import { getIdentityBlockHtml } from '@/lib/shiki-highlight';
import { Database, ShieldCheck, CheckCircle2, CloudLightning } from 'lucide-react';

const ENGINEERING_STEPS = [
  {
    number: '01',
    title: 'Schema & Migrations',
    description: 'PostgreSQL schema and RLS modeling with Prisma migrations.',
    evidence: 'Nexus prisma/schema.prisma · Sovereign enable_rls',
    icon: Database,
  },
  {
    number: '02',
    title: 'Contract Validation',
    description: 'Runtime Zod schemas validate API inputs and structured outputs.',
    evidence: 'DevGuard lib/validation/schemas.ts · Nexus lib/validations',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Automated CI Gates',
    description: 'Vitest test suites, linting, and GitHub Actions CI checks.',
    evidence: 'DevGuard evals/run-eval.ts · Portfolio ci.yml',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'Resilient Fallbacks',
    description: 'Multi-provider model fallback routing and deterministic local modes.',
    evidence: 'DevGuard router.ts · Nexus lib/ai/providers.ts',
    icon: CloudLightning,
  },
];

export default async function About() {
  const { html, code } = await getIdentityBlockHtml();

  return (
    <section id="about" className="relative py-20 md:py-28 border-b border-[--border-hairline]">
      <Container>
        <SectionHeader
          title="About"
          description="Full-stack development from database schema to deployment."
        />

        {/* Two-Column About Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: 3 Narrative Paragraphs (<= 68ch) */}
          <div className="lg:col-span-6 space-y-6 max-w-[68ch] text-[--text-secondary] text-base sm:text-lg leading-relaxed font-sans">
            <p>
              I&apos;m a backend-focused full-stack systems engineer in New Delhi architecting multi-tenant web platforms from database schema and row-level security to resilient API boundaries, authentication, and CI/CD—centered on{' '}
              <strong className="text-[--text-primary] font-semibold">
                Node.js, TypeScript, PostgreSQL, Next.js and React
              </strong>
              .
            </p>

            <p>
              I have shipped{' '}
              <strong className="text-[--text-primary] font-semibold">Nexus AI Workspace</strong> (a
              multi-tenant AI workspace with non-blocking multimodal ingestion, RBAC, and credit metering) and{' '}
              <strong className="text-[--text-primary] font-semibold">DevGuard AI</strong> (a deterministic
              4-stage GitHub security &amp; PR review App), while engineering{' '}
              <strong className="text-[--text-primary] font-semibold">Sovereign</strong> (a multi-tenant
              SaaS workflow platform with fail-closed PostgreSQL RLS and Inngest durable execution).
            </p>

            <p>
              I design for the parts that break in production: runtime Zod schema validation, zero-downtime
              database migrations, cryptographic prompt isolation, and deterministic fallbacks when upstream
              LLM or mail providers fail. Backed by a Diploma in IT (2026), I&apos;m available immediately in
              Delhi NCR or remote, with full legal eligibility to work in India without sponsorship under the
              1950 Indo-Nepal Treaty.
            </p>
          </div>

          {/* Right Column: Sticky Identity Block (Build-time Shiki highlighted) */}
          <div className="lg:col-span-6 sticky top-24">
            <IdentityBlock highlightedHtml={html} rawCode={code} />
          </div>
        </div>

        {/* Process / Engineering Systems Compact Strip */}
        <div id="process" className="mt-20 pt-12 border-t border-[--border-hairline]">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[--accent] font-semibold">
              Delivery Sequence · Engineering Discipline
            </h3>
            <span className="text-xs font-mono text-[--text-tertiary]">
              Practices verified across shipped project repositories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENGINEERING_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-[--radius-card] border border-[--border-hairline] bg-[--bg-surface-1] p-5 flex flex-col justify-between transition-colors hover:border-[--border-strong] group"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs mb-3">
                      <span className="font-bold text-[--accent]">{step.number}</span>
                      <Icon size={16} className="text-[--text-tertiary] group-hover:text-[--accent] transition-colors" />
                    </div>
                    <h4 className="text-sm font-semibold text-[--text-primary] mb-1.5">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[--text-secondary] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[--border-hairline] font-mono text-[10px] text-[--text-tertiary]">
                    {step.evidence}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
