import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IdentityBlock from '@/components/ui/IdentityBlock';
import { getIdentityBlockHtml } from '@/lib/shiki-highlight';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';
import { Database, ShieldCheck, CheckCircle2, CloudLightning } from 'lucide-react';

const STEP_ICONS = [Database, ShieldCheck, CheckCircle2, CloudLightning] as const;

const ENGINEERING_STEPS = PORTFOLIO_CONFIG.engineeringSteps.map((step, idx) => ({
  ...step,
  icon: STEP_ICONS[idx % STEP_ICONS.length],
}));

export default async function About() {
  const { html, code } = await getIdentityBlockHtml();

  return (
    <section id="about" className="relative py-20 md:py-28 border-b border-[var(--border-hairline)]">
      <Container>
        <SectionHeader
          title="About"
          description="Full-stack development from database schema to deployment."
        />

        {/* Two-Column About Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: 3 Narrative Paragraphs (<= 68ch) */}
          <div className="lg:col-span-6 space-y-6 max-w-[68ch] text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed font-sans">
            {PORTFOLIO_CONFIG.bio.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Right Column: Sticky Identity Block (Build-time Shiki highlighted) */}
          <div className="lg:col-span-6 sticky top-24">
            <IdentityBlock highlightedHtml={html} rawCode={code} />
          </div>
        </div>

        {/* Process / Engineering Systems Compact Strip */}
        <div id="process" className="mt-20 pt-12 border-t border-[var(--border-hairline)]">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
              Delivery Sequence · Engineering Discipline
            </h3>
            <span className="text-xs font-mono text-[var(--text-tertiary)]">
              Practices verified across shipped project repositories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENGINEERING_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-5 flex flex-col justify-between transition-colors hover:border-[var(--border-strong)] group"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs mb-3">
                      <span className="font-bold text-[var(--accent)]">{step.number}</span>
                      <Icon size={16} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors" />
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] font-mono text-[10px] text-[var(--text-tertiary)]">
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
