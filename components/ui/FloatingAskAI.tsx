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
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] px-4 py-2.5 font-sans text-xs font-medium text-[var(--text-primary)] shadow-xl transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-dim)] hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      aria-label="Ask AI assistant"
    >
      <Icon name="message-square" size={14} className="text-[var(--accent)]" />
      <span>Ask AI</span>
    </button>
  );
}
