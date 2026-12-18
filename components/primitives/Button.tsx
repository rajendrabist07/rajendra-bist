import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      className = '',
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary:
        'bg-[var(--accent)] text-[var(--accent-ink)] hover:brightness-105 active:scale-[0.98] border border-[var(--accent)] font-sans font-medium shadow-[var(--shadow-hairline)]',
      secondary:
        'bg-[var(--bg-surface-2)] text-[var(--text-primary)] border border-[var(--line-soft)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface-3)] active:scale-[0.98] font-sans font-medium',
      ghost:
        'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] border border-transparent font-sans font-medium',
    }[variant];

    const sizeStyles = {
      sm: 'h-8 min-h-[44px] md:min-h-0 px-3 text-xs font-sans',
      md: 'h-10 min-h-[44px] md:min-h-0 px-4 text-sm font-sans',
      lg: 'h-11 min-h-[44px] px-6 text-base font-sans',
    }[size];

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] transition-all duration-[var(--duration-micro)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)] motion-reduce:transform-none ${variantStyles} ${sizeStyles} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
