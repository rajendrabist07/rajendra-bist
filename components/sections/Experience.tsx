import React from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { Hammer, Calendar, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28 border-b border-[--line-hair]">
      <Container>
        <SectionHeader
          title="Experience"
          description="Shipped software systems and engineering milestones."
        />

        {/* "Today" Live Marker */}
        <div className="mt-12 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[--line-soft] bg-[--bg-surface-2] px-4 py-1.5 font-sans text-xs text-[--text-primary] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[--status-live] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[--status-live]" />
            </span>
            <span className="font-semibold text-[--text-primary]">Today</span>
            <span className="text-[--text-tertiary]">·</span>
            <span className="text-[--text-secondary]">{PORTFOLIO_CONFIG.identity.availability.formatted}</span>
          </div>
        </div>

        {/* Single Shipped Software Lane (Education lives exclusively in #credentials) */}
        <div className="mt-10 max-w-4xl mx-auto space-y-6">
          <h3 className="flex items-center gap-2 pb-3 border-b border-[--line-hair] font-sans text-xs text-[--accent] font-semibold">
            <Hammer size={15} />
            <span>Building · Shipped Software</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PORTFOLIO_CONFIG.experience.map((item) => (
              <article
                key={item.org}
                className="rounded-[--radius-card] border border-[--line-soft] bg-[--bg-surface-1] p-5 flex flex-col justify-between transition-all hover:border-[--line-accent] [box-shadow:var(--inner-highlight)] focus-within:ring-2 focus-within:ring-[--focus-ring]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-sm text-[--text-primary] leading-snug">
                      {item.org}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[12px] text-[--text-tertiary] mb-3">
                    <Calendar size={12} className="shrink-0" />
                    <span>{item.timeframe}</span>
                  </div>
                  <p className="text-sm text-[--text-secondary] leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[--line-hair] flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[12px] text-[--text-tertiary]">{item.role}</span>
                  <Link
                    href="#projects"
                    className="inline-flex items-center gap-1 font-mono text-[12px] text-[--accent] hover:underline"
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
