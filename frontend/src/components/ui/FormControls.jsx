const controlClass = 'ui-focus h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-foreground shadow-xs transition placeholder:text-foreground-muted hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-50';

export function Input({ label, error, hint, id, className = '', ...props }) {
  const inputId = id || props.name;
  const descriptionId = error || hint ? `${inputId}-description` : undefined;
  return <label className="grid gap-1.5 text-sm font-medium text-foreground" htmlFor={inputId}>
    {label && <span>{label}</span>}
    <input id={inputId} aria-invalid={Boolean(error)} aria-describedby={descriptionId} className={`${controlClass} ${error ? 'border-danger' : ''} ${className}`} {...props} />
    {(error || hint) && <span id={descriptionId} className={`text-xs ${error ? 'text-danger' : 'text-foreground-muted'}`}>{error || hint}</span>}
  </label>;
}

export function Select({ label, error, hint, id, className = '', children, ...props }) {
  const selectId = id || props.name;
  const descriptionId = error || hint ? `${selectId}-description` : undefined;
  return <label className="grid gap-1.5 text-sm font-medium text-foreground" htmlFor={selectId}>
    {label && <span>{label}</span>}
    <select id={selectId} aria-invalid={Boolean(error)} aria-describedby={descriptionId} className={`${controlClass} ${error ? 'border-danger' : ''} ${className}`} {...props}>{children}</select>
    {(error || hint) && <span id={descriptionId} className={`text-xs ${error ? 'text-danger' : 'text-foreground-muted'}`}>{error || hint}</span>}
  </label>;
}
