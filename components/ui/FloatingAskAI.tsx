'use client';

import React from 'react';
import { Icon } from '@/components/primitives/Icon';

/**
 * FloatingAskAI: Bottom-right persistent trigger.
 * Opens the unified command palette directly in AI mode.
 * Styled with Blueprint design tokens (no hardcoded colors or radii).
 */
export default function FloatingAskAI() {
  const openChat = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cmdk', { detail: { mode: 'ai' } }));
    }
  };

  return (
    <button
      type="button"
      onClick={openChat}
      className="fixed bottom-5 right-5 z-40 inline-flex h-10 min-h-[44px] md:min-h-0 items-center gap-2 rounded-[var(--radius-control)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] px-4 font-sans text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-raised)] transition-colors duration-[var(--duration-micro)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface-3)] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      aria-label="Ask AI assistant"
    >
      <Icon name="message-square" size={14} className="text-[var(--accent)]" />
      <span>Ask AI</span>
    </button>
  );
}
