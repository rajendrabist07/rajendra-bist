import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { Hammer, Calendar, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28 border-b border-[var(--line-hair)]">
      <Container>
        <SectionHeader
          title="Projects timeline"
          description="Shipped software systems and engineering milestones."
        />

        {/* "Today" Live Marker */}
        <div className="mt-12 flex items-center justify-start">
          <div className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] px-4 py-1.5 font-sans text-xs text-[var(--text-primary)] shadow-[var(--shadow-hairline)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-live)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--status-live)]" />
            </span>
            <span className="font-semibold text-[var(--text-primary)]">Today</span>
            <span className="text-[var(--text-tertiary)]">·</span>
            <span className="text-[var(--text-secondary)]">
              {PORTFOLIO_CONFIG.identity.availability.status} · {PORTFOLIO_CONFIG.identity.availability.noticePeriod}
            </span>
          </div>
        </div>

        {/* Single Shipped Software Lane (Education lives exclusively in #credentials) */}
        <div className="mt-10 w-full space-y-6">
          <h3 className="flex items-center gap-2 pb-3 border-b border-[var(--line-hair)] font-sans text-xs text-[var(--accent)] font-semibold">
            <Hammer size={15} />
            <span>Building · Shipped Software</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PORTFOLIO_CONFIG.experience.map((item) => (
              <article
                key={item.org}
                className="rounded-[var(--radius-card)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)] p-5 flex flex-col justify-between transition-all hover:border-[var(--line-accent)] [box-shadow:var(--inner-highlight)] focus-within:ring-2 focus-within:ring-[var(--focus-ring)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-sm text-[var(--text-primary)] leading-snug">
                      {item.org}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[12px] text-[var(--text-tertiary)] mb-3">
                    <Calendar size={12} className="shrink-0" />
                    <span>{item.timeframe}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--line-hair)] flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[12px] text-[var(--text-tertiary)]">{item.role}</span>
                  <Link
                    href="#projects"
                    className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Case File</span>
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
