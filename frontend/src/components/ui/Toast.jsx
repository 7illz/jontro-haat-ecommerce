import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const icons = { success: CheckCircle2, error: AlertCircle, info: Info };

export function Toast({ message, variant = 'info', onClose }) {
  const Icon = icons[variant] || Info;
  if (!message) return null;
  return <div role={variant === 'error' ? 'alert' : 'status'} className="fixed right-4 top-4 z-[110] flex max-w-sm items-start gap-3 rounded-xl border border-border bg-surface-raised p-4 text-foreground shadow-overlay">
    <Icon className={`mt-0.5 size-5 shrink-0 ${variant === 'error' ? 'text-danger' : variant === 'success' ? 'text-success' : 'text-primary'}`} />
    <p className="flex-1 text-sm font-medium">{message}</p>
    {onClose && <button type="button" onClick={onClose} className="ui-focus rounded-md text-foreground-muted hover:text-foreground" aria-label="Dismiss notification"><X className="size-4" /></button>}
  </div>;
}
