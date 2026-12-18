import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { Award, GraduationCap, Calendar, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

export default function Credentials() {
  return (
    <section id="credentials" className="relative py-20 md:py-28 border-b border-[var(--line-hair)]">
      <Container>
        <SectionHeader
          title="Education & Certifications"
          description="Completed 6-month certification program, academic foundation, and verification link."
        />

        {/* 2-Card Grid sourced directly from PORTFOLIO_CONFIG.education (0 orphan cells) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_CONFIG.education.map((card) => {
            const hasVerify = 'verifyUrl' in card && Boolean(card.verifyUrl);
            const Icon = hasVerify ? Award : GraduationCap;
            return (
              <article
                key={card.degree}
                className="h-full rounded-[var(--radius-card)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)] p-6 flex flex-col justify-between transition-all hover:border-[var(--line-accent)] [box-shadow:var(--inner-highlight)] focus-within:ring-2 focus-within:ring-[var(--focus-ring)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] border border-[var(--line-hair)] text-[var(--accent)]">
                      <Icon size={18} />
                    </div>
                    {card.timeframe && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] px-2.5 py-1 rounded-[var(--radius-control)]">
                        <Calendar size={12} aria-hidden="true" />
                        {card.timeframe}
                      </span>
                    )}
                  </div>

                  {'type' in card && card.type && (
                    <span className="font-sans text-xs text-[var(--accent)] font-medium">
                      {card.type}
                    </span>
                  )}

                  <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight mt-1 mb-1">
                    {card.degree}
                  </h3>

                  <div className="text-sm font-sans text-[var(--text-secondary)] mb-3">
                    {card.institution}
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.details}
                  </p>
                </div>

                {hasVerify && 'verifyUrl' in card && card.verifyUrl && (
                  <div className="mt-5 pt-4 border-t border-[var(--line-hair)]">
                    <a
                      href={card.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[var(--radius-control)]"
                    >
                      <span>Verify certificate</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
