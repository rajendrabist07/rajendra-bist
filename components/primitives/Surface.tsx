import React from 'react';

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  level?: 1 | 2 | 3;
  interactive?: boolean;
}

export const Surface: React.FC<SurfaceProps> = ({
  level = 1,
  interactive = false,
  className = '',
  children,
  ...props
}) => {
  const levelStyles = {
    1: 'bg-[var(--bg-surface-1)] border border-[var(--border-hairline)] rounded-[var(--radius-card)]',
    2: 'bg-[var(--bg-surface-2)] border border-[var(--border-strong)] rounded-[var(--radius-card)]',
    3: 'bg-[var(--bg-surface-3)] border border-[var(--border-hairline)] rounded-[var(--radius-control)]',
  }[level];

  const interactiveStyles = interactive
    ? 'hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-soft)] transition-all duration-[var(--duration-standard)]'
    : '';

  return (
    <div
      className={`${levelStyles} ${interactiveStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
