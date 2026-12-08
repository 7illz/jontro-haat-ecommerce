# JontroHaat Design System

JontroHaat uses a soft-modern, editorial visual system designed for a mobile-first Bangladeshi storefront. New UI should use semantic tokens and shared primitives instead of page-specific colors and controls.

## Foundations

- **Primary:** forest teal for actions, links, focus, and selected states.
- **Accent:** warm amber, exposed through the semantic `warning` scale and used sparingly for promotional emphasis.
- **Surfaces:** `canvas`, `surface`, `surface-raised`, and `surface-muted` automatically adapt to light and dark themes.
- **Text:** `foreground`, `foreground-secondary`, and `foreground-muted`.
- **Feedback:** `success`, `warning`, and `danger`, each with a paired soft background.
- **Typography:** DM Serif Display for expressive headings; Inter for UI and body copy. Noto Bengali families are fallbacks for Bangla text.
- **Shape:** controls use 12px corners; cards and panels use 16–20px corners.
- **Depth:** prefer borders plus `shadow-xs`, `shadow-soft`, or `shadow-card`. Reserve `shadow-overlay` for modals, drawers, and menus.

Theme preference is stored under `jontrohaat-theme`. Use `useTheme()` for theme controls; do not style components by branching on the current theme.

## Type scale

Use Tailwind's consistent scale: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, and `text-4xl`. Use `font-display` for merchandising headings and `font-sans` everywhere else.

## Primitives

Import primitives from `src/components/ui`:

```jsx
import { Button, Card, Input, Price, QuantityStepper, Rating } from './components/ui';
```

- `Button`: `primary`, `secondary`, `ghost`, and `danger`; sizes `sm`, `md`, `lg`, and `icon`.
- `Input` / `Select`: pass `label`, `hint`, and `error` to receive accessible descriptions.
- `Badge`: `neutral`, `primary`, `success`, `warning`, and `danger`.
- `Card`: accepts an optional `as` element and standard HTML props.
- `Modal` / `Drawer`: controlled with `open` and `onClose`; always provide a clear `title`.
- `Toast`: uses `status` semantics, or `alert` for errors.
- `Skeleton`: decorative loading placeholder; provide dimensions through `className`.
- `Rating`: pass `value` and optional review `count`.
- `Price`: formats BDT with the `৳` symbol; `compareAt` displays a struck-through reference price.
- `QuantityStepper`: controlled with `value` and `onChange`, with optional `min` and `max`.

## Interaction and accessibility

- Use semantic HTML before ARIA.
- Keep tap targets at least 44px for primary mobile controls.
- Never remove visible focus rings; use `ui-focus` on custom interactive elements.
- All icon-only buttons require an accessible label.
- Motion is subtle and automatically minimized by the global `prefers-reduced-motion` rule.
- Images must have meaningful alt text, explicit aspect ratios, and `loading="lazy"` below the fold.

Legacy `brand`, `gray`, and seasonal utility colors remain temporarily for incremental migration. Do not use them in new components.
