# Charts Essentials — React + Tailwind

18 chart cards as React components styled with Tailwind CSS v4.

## Setup
1. Copy this `react/` folder into your project, e.g. `src/components/charts/`.
2. Needs React 18+ and Tailwind CSS v4 (container queries are built in).
3. Load the fonts: Inter for text and DM Mono (500) for card titles, exposed as the CSS variable `--font-dm-mono`
   (with Next.js: `DM_Mono({ weight: "500", variable: "--font-dm-mono" })`).

## Use
```tsx
import { Balance } from "./charts";

<div className="h-[340px] w-[560px]">
  <Balance size="web" />
</div>
```

Sizes: `web` (about 560×340), `mobile` (360px wide, about 300 tall), `tile` (dashboard 2×2, about 360×240),
`wide` (full width, about 280 tall), `mini` (about 240×124). The card fills its box, so set the box size.

The data inside each card is sample data. Replace the constants at the top of each file with your own.
