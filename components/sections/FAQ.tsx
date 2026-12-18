import React from 'react';
import { ChevronDown } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { PORTFOLIO_FAQS } from '@/content/faq';

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-20 md:py-24 border-t border-[var(--line-hair)]"
      aria-label="Frequently Asked Questions"
    >
      <Container>
        <SectionHeader
          eyebrow="FAQ · Hiring & Architecture"
          title="Quick answers for teams."
          description="Work authorization, availability, and core architectural decisions across production projects."
        />

        <div className="mt-8 space-y-3 max-w-4xl">
          {PORTFOLIO_FAQS.map((item) => (
            <details
              key={item.id}
              className="group rounded-[var(--radius-card)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)] transition-colors open:border-[var(--line-accent)]"
            >
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[var(--radius-card)]">
                <span>{item.question}</span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--accent)] transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="border-t border-[var(--line-hair)] px-5 py-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
