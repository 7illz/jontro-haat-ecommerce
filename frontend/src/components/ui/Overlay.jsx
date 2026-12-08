import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

function Overlay({ open, onClose, title, description, side, children }) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    const handleKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const position = side ? `${side === 'left' ? 'left-0' : 'right-0'} top-0 h-full w-[min(90vw,26rem)] rounded-none` : 'm-auto w-[min(92vw,34rem)]';
  return <div className={`fixed inset-0 z-[100] flex ${side ? (side === 'left' ? 'justify-start' : 'justify-end') : ''}`} role="presentation">
    <button type="button" className="absolute inset-0 bg-overlay backdrop-blur-sm" onClick={onClose} aria-label="Close overlay" />
    <section ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={description ? descriptionId : undefined} className={`relative z-10 border border-border bg-surface-raised p-6 text-foreground shadow-overlay outline-none ${position}`}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div><h2 id={titleId} className="font-display text-xl font-semibold">{title}</h2>{description && <p id={descriptionId} className="mt-1 text-sm text-foreground-muted">{description}</p>}</div>
        <button type="button" onClick={onClose} className="ui-focus grid size-9 shrink-0 place-items-center rounded-lg hover:bg-surface-muted" aria-label="Close"><X className="size-5" /></button>
      </div>
      {children}
    </section>
  </div>;
}

export function Modal(props) { return <Overlay {...props} />; }
export function Drawer(props) { return <Overlay side={props.side || 'right'} {...props} />; }
