import React from 'react';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'status' | 'tech' | 'blueprint';
  activeDot?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  variant = 'tech',
  activeDot = false,
  className = '',
  children,
  ...props
}) => {
  const variantStyles = {
    status:
      'bg-[var(--status-live-dim)] text-[var(--status-live)] border border-[var(--status-live)]/30 font-sans text-xs rounded-[var(--radius-pill)] px-3 py-1 font-medium inline-flex items-center gap-1.5',
    tech:
      'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border border-[var(--line-hair)] hover:border-[var(--line-accent)] hover:text-[var(--text-primary)] hover:-translate-y-px transition-all font-sans text-xs rounded-[var(--radius-control)] px-2.5 py-0.5 inline-flex items-center gap-1.5 motion-reduce:transform-none',
    blueprint:
      'bg-[var(--accent-dim)] text-[var(--accent)] border border-[var(--line-accent)] font-sans text-xs px-2.5 py-0.5 rounded-[var(--radius-control)] font-medium inline-flex items-center gap-1.5',
  }[variant];

  return (
    <span className={`${variantStyles} ${className}`} {...props}>
      {activeDot && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)] animate-pulse"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
