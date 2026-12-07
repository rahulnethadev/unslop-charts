# Expense breakdown

Spend by category for one month.

## Anatomy
- Card: white, 1px `#ECEDEF` border, radius 16px, padding 20px (top 10px)
- Header 42px: 16px line icon in `#6F6F6F` + title in DM Mono 500, 12px, uppercase, tracking 0.01em, `#6F6F6F`; action on the right; 1px `#F1F2F4` divider under it
- Header action, one of: select (`Monthly ⌄`), link (`Full stats →` / `Details →`), or a 32px `•••` button; all 11px/500 `#1F2937`, 1px `#E2E4E8` border, radius 7px
- Headline value Inter 600 28px, tracking -0.02em, `#0F172A`; unit 0.62em `#9CA3AF`; caption 12px `#6B7280`
- Change badge: radius full, 10px/600 with a 10px arrow; up `#16A34A` on `#E7F7EE`, down `#E11D48` on `#FDECEF`; note after it 11px `#9CA3AF`
- Stat row: 2–3 equal columns, value 22px/600, label 12px `#9CA3AF`
- Axis labels 10px `#9CA3AF`; grid lines 1px dashed `#E5E7EB`; legend dots 7px, labels 12px `#6B7280`, gap 18px
- Caption `Total · Nov 2026`, value, down badge
- 132px donut, segments `#5B4FE0`, `#22C3E6`, `#F59E0B`, `#E11D48`, `#D1D5DB`; centre total 18px/600 + `this month` 10px
- List right of the donut, rows 10px apart: dot + name 12px `#6B7280`, value 12px/600 `#1F2937`, share 10px `#9CA3AF`

## Variants
- default

## Sizes & spacing
- Every card ships in five sizes. Pick the size from where the card lives, not from the data.
- **Web** — about 560×340px. Everything shown.
- **Mobile** — full width of a 360px screen, about 300px tall. Fewer x labels, no in-bar labels, legends kept.
- **Dashboard 2×2** — one tile of a two-by-two grid, about 360×240px. Value and change badge on one line, captions and legends hidden, `Full stats` becomes `Details`.
- **Wide** — full content width, about 280px tall. Headline and stats on the left (30%), chart on the right.
- **Mini** — a KPI tile, about 240×124px. Title, value, change badge and a tiny chart with no axes or labels.

## States
- hover: tooltip with the exact value

## Behaviour
- Animate on first render only.

## Accessibility
- Wrap in `<figure>` with a `<figcaption>`; give the chart an `aria-label` summary or a data table toggle.

## Do
- Use tokens for every colour, radius and shadow.

## Don't
- Don't restyle per page — consistency is the point.

All values refer to `tokens.json`. Never hard-code colours or sizes that aren't there.
