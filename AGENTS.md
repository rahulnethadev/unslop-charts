# Instructions for AI coding agents

You are implementing UI from **Charts Essentials** by Unslop. Follow these rules exactly.

## Read in this order
1. `design-system.md` — the visual rules.
2. `tokens.json` — the only source of values. Never invent colours, sizes, radii or shadows.
3. `code/theme.css` — tokens as Tailwind v4 theme variables. Import it instead of re-typing values.
4. Component specs:
   - `components/balance.md`
   - `components/check-out.md`
   - `components/daily-steps.md`
   - `components/donut-kpi.md`
   - `components/expense-breakdown.md`
   - `components/heart-rate-last-night.md`
   - `components/mrr-growth.md`
   - `components/sales-by-region.md`
   - `components/smart-scale.md`
   - `components/support-tickets.md`
   - `components/uptime.md`
   - `components/walking.md`
   - `components/web-analytics.md`
   - `components/website-traffic.md`
   - `components/activity.md`
   - `components/heart-rate-day.md`
   - `components/conversion.md`
   - `components/financial-statements.md`

## How to implement
- If the project uses React and Tailwind, start from the ready-made components in `react/` (see `react/README.md`) and only adapt the data. Otherwise build from the specs.
- Map the tokens into the project first (import `code/theme.css`, or translate `tokens.json` into the project's styling system).
- Build each component once with props for its documented variants and sizes. Implement every listed state.
- Follow each spec's Behaviour and Accessibility sections — they are requirements, not suggestions.
- Prefer the project's existing primitives (e.g. Radix, shadcn/ui) for focus management, then style them to match the spec.

## Preserve visual consistency
- If something you need isn't specified, ask the user rather than guessing.
- Don't add gradients, shadows or animations that aren't in the specs.
- When you finish, list every place you deviated from the spec and why.
