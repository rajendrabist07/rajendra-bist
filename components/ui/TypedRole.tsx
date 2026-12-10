import React from 'react';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

/**
 * Renders the canonical role label in server HTML on first paint with zero
 * layout shift or client-side typewriter flicker.
 */
export default function TypedRole() {
  return (
    <div className="min-h-[1.75rem] flex items-center text-base sm:text-xl md:text-2xl font-mono text-[--accent] font-medium tracking-tight">
      <span>{PORTFOLIO_CONFIG.roleLabel}</span>
    </div>
  );
}
