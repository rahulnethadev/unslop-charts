# Charts Essentials — design system

## Philosophy
Each card answers one question. Soft neutrals with a single accent per card, realistic numbers, grid lines that whisper, exact values on hover, and a defined layout for every size: mobile, web, dashboard 2×2, wide and mini.

## Colour
- Neutrals: `paper` page background, `surface` cards and panels, `line` / `line-strong` borders, `ink` / `ink-soft` / `muted` text.
- Accent `#5B4FE0`: current/selected state, links, focus rings, one primary button per view. `accent-subtle` for selected backgrounds.
- Semantic: `success`, `warning`, `danger` only for status — never decoration.
- Text on `accent` uses `on-accent`. Body text is always `ink` or `ink-soft` on `paper`/`surface` (AA contrast).

## Typography
- `sans`: Inter, ui-sans-serif, system-ui, sans-serif
- `mono`: DM Mono, ui-monospace, monospace
- Body 14px / 1.5. Labels 13px / 500. Page titles 24px / 600 (marketing 48px).
- Use tabular figures for every number in a table, total or price.
- Sentence case everywhere. No all-caps except 11px section labels.

## Spacing
4px base grid (`space` tokens). Component padding 12–24px; section gaps 24–40px; page gutters 24px (16px on mobile).

## Radius
`sm` 4px badges · `md` 8px inputs, buttons, cards · `lg` 12px dialogs and panels · `full` avatars and pills.

## Shadows
Flat by default. `sm` for sticky bars, `md` for popovers/menus, `lg` for dialogs and dragged items only.

## Motion
`base` 180ms `easeOut` for entering, `fast` 120ms `easeIn` for leaving. Animate opacity and transform only. Respect `prefers-reduced-motion`.

## Layout & responsive
Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280. Content max-width 1280px.
Design mobile-first; each component spec lists what changes below its breakpoint.

## Focus
Every interactive element shows a 2px `accent` outline with 2px offset on `:focus-visible`.
