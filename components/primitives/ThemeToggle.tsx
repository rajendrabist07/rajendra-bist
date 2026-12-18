'use client';

import React from 'react';
import { useTheme } from '@/components/theme-provider';
import { Icon } from './Icon';

export interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = true,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="button"
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 items-center justify-center gap-2 px-3 rounded-[var(--radius-control)] font-mono text-xs border border-[var(--line-soft)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface-3)] transition-colors duration-[var(--duration-micro)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${className}`}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={14} className="text-[var(--accent)]" />
      {showLabel && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
};
