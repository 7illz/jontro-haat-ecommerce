import { Star } from 'lucide-react';

const badgeVariants = {
  neutral: 'bg-surface-muted text-foreground-secondary',
  primary: 'bg-primary-soft text-primary-strong',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning-strong',
  danger: 'bg-danger-soft text-danger',
};

export function Badge({ variant = 'neutral', className = '', children }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${badgeVariants[variant]} ${className}`}>{children}</span>;
}

export function Card({ as: Element = 'div', className = '', children, ...props }) {
  return <Element className={`rounded-2xl border border-border bg-surface-raised shadow-card ${className}`} {...props}>{children}</Element>;
}

export function Skeleton({ className = '', ...props }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-xl bg-surface-muted ${className}`} {...props} />;
}

export function Rating({ value = 0, count, size = 'md', className = '', label }) {
  const roundedValue = Math.round(Number(value) || 0);
  return <div className={`inline-flex items-center gap-2 ${className}`} aria-label={label || `${value} out of 5 stars`}>
    <span className="inline-flex" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => <Star key={star} className={`${size === 'sm' ? 'size-3.5' : 'size-4'} ${star <= roundedValue ? 'fill-warning text-warning' : 'fill-transparent text-border-strong'}`} />)}
    </span>
    {count !== undefined && <span className="text-xs text-foreground-muted">({count})</span>}
  </div>;
}

export function Price({ amount, compareAt, className = '' }) {
  const format = (value) => `৳${Number(value || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 })}`;
  return <span data-testid="product-price" className={`inline-flex flex-wrap items-baseline gap-2 ${className}`}>
    <span className="font-display text-xl font-semibold text-foreground">{format(amount)}</span>
    {Number(compareAt) > Number(amount) && <del className="text-sm text-foreground-muted">{format(compareAt)}</del>}
  </span>;
}
