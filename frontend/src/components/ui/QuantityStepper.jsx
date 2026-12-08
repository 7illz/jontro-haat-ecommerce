import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({ value = 1, min = 1, max = 99, onChange, disabled = false, label = 'Quantity' }) {
  const update = (next) => onChange?.(Math.min(max, Math.max(min, next)));
  return <div className="inline-flex h-11 items-center rounded-xl border border-border bg-surface" role="group" aria-label={label}>
    <button type="button" className="ui-focus grid size-10 place-items-center rounded-lg text-foreground-secondary hover:bg-surface-muted disabled:opacity-40" onClick={() => update(value - 1)} disabled={disabled || value <= min} aria-label="Decrease quantity"><Minus className="size-4" /></button>
    <span className="min-w-9 text-center text-sm font-semibold text-foreground" aria-live="polite">{value}</span>
    <button type="button" className="ui-focus grid size-10 place-items-center rounded-lg text-foreground-secondary hover:bg-surface-muted disabled:opacity-40" onClick={() => update(value + 1)} disabled={disabled || value >= max} aria-label="Increase quantity"><Plus className="size-4" /></button>
  </div>;
}
