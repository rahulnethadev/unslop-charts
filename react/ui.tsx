import type { CSSProperties, ReactNode } from "react";

// Shared chrome for the chart cards, matched to the Figma library:
// white card, 16px radius, hairline border, mono title with a coloured icon,
// a divider under the header, big Inter numbers with muted units.

export type ChartSize = "mobile" | "web" | "tile" | "wide" | "mini";

export const INK = "#0f172a";
export const MUTED = "#9ca3af";
export const LINE = "#eef0f3";
export const TRACK = "#f1f2f5";
export const PURPLE = "#5b4fe0";
export const ORANGE = "#f59e0b";
export const GREEN = "#22c55e";
export const RED = "#e11d48";
export const SKY = "#0ea5e9";
export const CYAN = "#22c3e6";
export const TEAL = "#14b8a6";
export const BLUE = "#1e40af";

/* ---------------------------------------------------------------- icons */

export type IconKind =
  | "wallet" | "cart" | "users" | "swap" | "gauge" | "steps" | "pie" | "feet" | "flame" | "receipt" | "funnel" | "heart"
  | "trend" | "smile" | "briefcase" | "bag" | "globe" | "chart" | "moon" | "scale" | "ticket" | "layers" | "server"
  | "bars" | "pulse" | "target" | "message" | "clock" | "code" | "bolt" | "devices" | "calendar";

export function Icon({ kind, className = "size-4" }: { kind: IconKind; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const d: Record<IconKind, ReactNode> = {
    wallet: <path {...p} d="M2.5 4.5h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-8a1.5 1.5 0 0 1 1.5-1.5h8M11 9h.01" />,
    cart: <path {...p} d="M1.5 2h2l1.6 8h7.4l1.5-5.5H4.3M6.5 13.5h.01M11.5 13.5h.01" />,
    users: <path {...p} d="M6 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM1.5 13.5c0-2.2 2-3.5 4.5-3.5s4.5 1.3 4.5 3.5M10.5 2.7a2.5 2.5 0 0 1 0 4.6M12 10.2c1.5.4 2.5 1.5 2.5 3.3" />,
    swap: <path {...p} d="M2 5h11l-3-3M14 11H3l3 3" />,
    gauge: <path {...p} d="M2.5 11a5.5 5.5 0 1 1 11 0M8 11l3-3.5" />,
    steps: <path {...p} d="M2 13.5V10h4V6.5h4V3h4" />,
    pie: <path {...p} d="M8 2a6 6 0 1 0 6 6H8z M10 1.5V6h4.5A4.5 4.5 0 0 0 10 1.5z" />,
    feet: (
      <>
        <ellipse {...p} cx="5" cy="9.5" rx="2" ry="3" />
        <ellipse {...p} cx="11" cy="6.5" rx="2" ry="3" />
      </>
    ),
    flame: <path {...p} d="M8 14.5c2.8 0 4.5-1.9 4.5-4.4 0-2.7-2.3-4.3-3.3-7.6-1.6 1.4-2.2 3-2.2 4.4-.8-.5-1.3-1.3-1.5-2.2-1.2 1.2-2 2.6-2 4.3 0 2.6 1.9 5.5 4.5 5.5z" />,
    receipt: <path {...p} d="M2.5 2.5h11v11h-11zM2.5 6.5h11M6 9.5h4" />,
    funnel: <path {...p} d="M2 3h12l-4.5 5v5l-3-1.5V8z" />,
    heart: <path {...p} d="M8 13.5S2 10 2 6a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4-6 7.5-6 7.5z" />,
    trend: <path {...p} d="M2 11.5l4-4 3 2.5 5-5.5M10 4.5h4v4" />,
    smile: (
      <>
        <circle {...p} cx="8" cy="8" r="6" />
        <path {...p} d="M5.5 9.5a3 3 0 0 0 5 0M6 6.5h.01M10 6.5h.01" />
      </>
    ),
    briefcase: <path {...p} d="M2 5h12v8H2zM5.5 5V3.5h5V5M2 8.5h12" />,
    bag: <path {...p} d="M3.5 5h9l-.7 9H4.2zM6 5V4a2 2 0 0 1 4 0v1" />,
    globe: (
      <>
        <circle {...p} cx="8" cy="8" r="6" />
        <path {...p} d="M2 8h12M8 2c1.8 2 1.8 10 0 12M8 2c-1.8 2-1.8 10 0 12" />
      </>
    ),
    chart: <path {...p} d="M2.5 2.5h11v11h-11zM5.5 11V8M8 11V5.5M10.5 11V9" />,
    moon: <path {...p} d="M13.5 9.5A5.5 5.5 0 1 1 6.5 2.5a4.5 4.5 0 0 0 7 7z" />,
    scale: <path {...p} d="M2.5 3.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1zM5.5 6.5a3.5 3.5 0 0 1 5 0L8 8" />,
    ticket: <path {...p} d="M2 4.5h12v2a1.5 1.5 0 0 0 0 3v2H2v-2a1.5 1.5 0 0 0 0-3z" />,
    layers: <path {...p} d="M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3" />,
    server: <path {...p} d="M2.5 2.5h11v4.5h-11zM2.5 9h11v4.5h-11zM5 4.75h.01M5 11.25h.01" />,
    bars: <path {...p} d="M3.5 13V9M8 13V3M12.5 13V6" />,
    pulse: <path {...p} d="M1.5 8h3l1.5-4 3 8 1.5-4h4" />,
    target: (
      <>
        <circle {...p} cx="8" cy="8" r="6" />
        <circle {...p} cx="8" cy="8" r="2.5" />
      </>
    ),
    message: <path {...p} d="M2.5 3h11v8H6l-3.5 2.5z" />,
    clock: (
      <>
        <circle {...p} cx="8" cy="8" r="6" />
        <path {...p} d="M8 5v3l2 1.5" />
      </>
    ),
    code: <path {...p} d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />,
    bolt: <path {...p} d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8z" />,
    devices: <path {...p} d="M1.5 3h10v7h-10zM4.5 13h4M12.5 6h2v7h-2" />,
    calendar: <path {...p} d="M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3" />,
  };
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      {d[kind]}
    </svg>
  );
}

/* ---------------------------------------------------------------- card */

type Head = { title: string; icon: IconKind; color: string; link?: string; menu?: string };

function Action({ link, menu, z }: { link?: string; menu?: string; z: ChartSize }) {
  const base = "flex shrink-0 items-center gap-1.5 rounded-[7px] border border-[#e2e4e8] bg-white py-1 text-[11px] leading-[15px] font-medium text-[#1f2937]";
  if (link)
    return (
      <span className={`${base} pr-2 pl-2.5`}>
        {z === "tile" ? "Details" : link}
        <svg viewBox="0 0 10 10" className="size-2.5" aria-hidden>
          <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  if (menu) return <span className={`${base} pr-2 pl-2.5`}>{menu}
        <svg viewBox="0 0 10 10" className="size-2.5 text-[#6b7280]" aria-hidden>
          <path d="M2.5 4l2.5 2.5L7.5 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg></span>;
  return (
    <span className={`${base} h-[25px] w-8 justify-center`}>
      <svg viewBox="0 0 12 4" className="h-1 w-3" aria-hidden>
        <circle cx="1.5" cy="2" r="1.2" fill="currentColor" />
        <circle cx="6" cy="2" r="1.2" fill="currentColor" />
        <circle cx="10.5" cy="2" r="1.2" fill="currentColor" />
      </svg>
    </span>
  );
}

const TITLE = "truncate font-[family-name:var(--font-dm-mono)] text-[12px] leading-none font-medium tracking-[0.01em] text-[#6f6f6f] uppercase";

export function Card({ title, icon, link, menu, z, children }: Head & { z: ChartSize; children: ReactNode }) {
  const tight = z === "tile";
  return (
    <div className="chart-card @container flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#ecedef] bg-white text-[#0f172a]">
      <div className={`flex h-[42px] shrink-0 items-center justify-between gap-3 border-b border-[#f1f2f4] ${tight ? "px-4" : "px-5"}`}>
        <span className="flex min-w-0 items-center gap-2 text-[#6f6f6f]">
          <Icon kind={icon} className="size-4 shrink-0" />
          <span className={TITLE}>{title}</span>
        </span>
        <Action link={link} menu={menu} z={z} />
      </div>
      <div className={`flex min-h-0 flex-1 flex-col ${tight ? "gap-2.5 px-4 pt-3 pb-3.5" : "gap-4 px-5 pt-4 pb-5"}`}>{children}</div>
    </div>
  );
}

/** Mini size: a KPI tile with the title, the headline number and a tiny chart. */
export function Mini({
  title,
  icon,
  value,
  unit,
  delta,
  down,
  children,
}: Pick<Head, "title" | "icon" | "color"> & { value: string; unit?: string; delta?: string; down?: boolean; children?: ReactNode }) {
  return (
    <div className="chart-card flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#ecedef] bg-white p-3 text-[#0f172a]">
      <span className="flex min-w-0 items-center gap-1.5 text-[#6f6f6f]">
        <Icon kind={icon} className="size-3.5 shrink-0" />
        <span className={`${TITLE} text-[10.5px]`}>{title}</span>
      </span>
      <div className="mt-1.5 flex items-center gap-2">
        <p className="text-xl leading-none font-semibold tracking-[-0.02em] tabular-nums">
          {value}
          {unit && <span className="ml-1 text-xs font-normal text-[#9ca3af]">{unit}</span>}
        </p>
        {delta && <Pill down={down}>{delta}</Pill>}
      </div>
      {children && <div className="relative mt-2 min-h-0 flex-1">{children}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------- numbers */

export function Value({ v, unit, z, color, className = "" }: { v: string; unit?: string; z: ChartSize; color?: string; className?: string }) {
  return (
    <p
      className={`leading-none font-semibold tracking-[-0.02em] whitespace-nowrap tabular-nums ${z === "tile" ? "text-[22px]" : "text-[28px]"} ${className}`}
      style={color ? { color } : undefined}
    >
      {v}
      {unit && <span className="ml-1.5 text-[0.62em] font-normal text-[#9ca3af]">{unit}</span>}
    </p>
  );
}

export function Caption({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`truncate text-[12px] leading-tight text-[#6b7280] ${className}`}>{children}</p>;
}

export function Pill({ children, down }: { children: ReactNode; down?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] leading-[12px] font-semibold tabular-nums ${
        down ? "bg-[#fdecef] text-[#e11d48]" : "bg-[#e7f7ee] text-[#16a34a]"
      }`}
    >
      <svg viewBox="0 0 10 10" className={`size-2.5 ${down ? "rotate-180" : ""}`} aria-hidden>
        <path d="M5 8.5v-7M2 4.5l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  );
}

export function Delta({ v, down, note, className = "" }: { v: string; down?: boolean; note?: string; className?: string }) {
  return (
    <p className={`flex min-w-0 items-center gap-1.5 text-[11px] text-[#9ca3af] ${className}`}>
      <Pill down={down}>{v}</Pill>
      {note && <span className="truncate">{note}</span>}
    </p>
  );
}

export type StatItem = { v: string; unit?: string; label?: string; color?: string; dot?: string; sub?: string; delta?: string; down?: boolean };

/** Two or three numbers side by side. `top` puts the label above the number. */
export function Stats({ items, z, top = false, dividers = false, className = "" }: { items: StatItem[]; z: ChartSize; top?: boolean; dividers?: boolean; className?: string }) {
  const small = z === "tile";
  return (
    <div className={`grid shrink-0 gap-3 ${className}`} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>
      {items.map((s, i) => {
        const label = s.label && (
          <span className={`flex min-w-0 items-center gap-1.5 truncate ${top ? "text-[#6b7280]" : "text-[#9ca3af]"} ${small ? "text-[11px]" : "text-[12px]"}`}>
            {s.dot && <span className="size-2 shrink-0 rounded-full" style={{ background: s.dot }} />}
            <span className="truncate">{s.label}</span>
          </span>
        );
        return (
          <div key={i} className={`min-w-0 ${dividers && i > 0 ? "border-l border-[#eef0f3] pl-3" : ""}`}>
            {top && label}
            <p
              className={`truncate leading-none font-semibold tracking-[-0.02em] tabular-nums ${top ? "mt-1.5" : ""} ${small ? "text-[17px]" : "text-[22px]"}`}
              style={s.color ? { color: s.color } : undefined}
            >
              {s.v}
              {s.unit && <span className={`ml-1 font-normal tracking-normal text-[#9ca3af] ${small ? "text-[11px]" : "text-[13px]"}`}>{s.unit}</span>}
            </p>
            {!top && label && <div className="mt-1">{label}</div>}
            {s.delta && z !== "tile" && (
              <div className="mt-2">
                <Pill down={s.down}>{s.delta}</Pill>
              </div>
            )}
            {s.sub && z !== "tile" && <p className="mt-1 truncate text-[12px] text-[#9ca3af]">{s.sub}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function Legend({ items, z, className = "" }: { items: [string, string][]; z: ChartSize; className?: string }) {
  if (z === "mini") return null;
  return (
    <div className={`flex shrink-0 flex-wrap items-center gap-x-[18px] gap-y-1 text-[12px] text-[#6b7280] ${className}`}>
      {items.map(([l, c]) => (
        <span key={l} className="flex items-center gap-1.5">
          <span className="size-[7px] rounded-full" style={{ background: c }} />
          {l}
        </span>
      ))}
    </div>
  );
}

/** Dark tooltip tag. */
export function Tag({ children, bg = INK, className = "", style }: { children: ReactNode; bg?: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`chart-tip pointer-events-none rounded-md px-1.5 py-0.5 text-[10px] leading-tight font-semibold whitespace-nowrap text-white shadow-sm ${className}`}
      style={{ background: bg, ...style }}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- plot area */

function thin<T>(list: T[], z: ChartSize, max = 7) {
  if (z !== "tile" && z !== "mobile") return list;
  if (list.length <= max) return list;
  const step = Math.ceil(list.length / Math.ceil(max / 1.5));
  return list.map((l, i) => (i % step === 0 || i === list.length - 1 ? l : ("" as T)));
}

function Ticks({ list, right = false }: { list: string[]; right?: boolean }) {
  return (
    <div className={`flex w-8 shrink-0 flex-col justify-between text-[10px] leading-none text-[#9ca3af] tabular-nums ${right ? "text-left" : "text-right"}`}>
      {list.map((t, i) => (
        <span key={i} className={i === 0 ? "" : i === list.length - 1 ? "-translate-y-full" : "-translate-y-1/2"}>
          {t}
        </span>
      ))}
    </div>
  );
}

/**
 * Chart area that fills the remaining height. `y` are tick labels top to bottom;
 * `x` are labels under evenly spaced columns, or spread edge to edge with `spread`.
 */
export function Plot({
  y,
  yRight = false,
  x,
  spread = false,
  active,
  activeBg = "#ede9fe",
  activeColor = PURPLE,
  grid = "dashed",
  z,
  className = "",
  children,
}: {
  y?: string[];
  yRight?: boolean;
  x?: string[];
  spread?: boolean;
  active?: number;
  activeBg?: string;
  activeColor?: string;
  grid?: "dashed" | "dotted" | "none";
  z: ChartSize;
  className?: string;
  children: ReactNode;
}) {
  const ys = y && (z === "tile" && y.length > 3 ? [y[0], y[Math.floor(y.length / 2)], y[y.length - 1]] : y);
  const xs = x && thin(x, z);
  return (
    <div className={`flex min-h-0 flex-1 flex-col ${className}`}>
      <div className="flex min-h-0 flex-1 gap-2">
        {ys && !yRight && <Ticks list={ys} />}
        <div className="relative min-h-0 flex-1">
          {ys && grid !== "none" && (
            <div className="absolute inset-0 flex flex-col justify-between">
              {ys.map((_, i) => (
                <span key={i} className={`border-t ${grid === "dashed" ? "border-dashed" : "border-dotted"} border-[#e5e7eb]`} />
              ))}
            </div>
          )}
          {children}
        </div>
        {ys && yRight && <Ticks list={ys} right />}
      </div>
      {xs && (
        <div
          className={`mt-2 text-center text-[10px] text-[#9ca3af] ${ys && !yRight ? "ml-10" : ""} ${ys && yRight ? "mr-10" : ""} ${spread ? "relative h-4" : "grid"}`}
          style={spread ? undefined : { gridTemplateColumns: `repeat(${xs.length}, minmax(0,1fr))` }}
        >
          {xs.map((l, i) => (
            <span
              key={i}
              className={spread ? "absolute -translate-x-1/2 whitespace-nowrap" : "truncate"}
              style={spread ? { left: `${(i / (xs.length - 1)) * 100}%` } : undefined}
            >
              {l && i === active ? (
                <span className="rounded-full px-2.5 py-0.5 font-medium" style={{ background: activeBg, color: activeColor }}>
                  {l}
                </span>
              ) : (
                l
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Evenly spaced columns that grow from the bottom. */
export function Cols({ n, gap = "gap-2", align = "items-end", children }: { n: number; gap?: string; align?: string; children: ReactNode }) {
  return (
    <div className={`absolute inset-0 grid ${align} ${gap}`} style={{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- svg helpers (0–100 space, stretched) */

export const Stretch = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 size-full overflow-visible ${className}`}>
    {children}
  </svg>
);

/** Values (0–100, bottom up) to points across the width. */
export const pts = (data: number[]) => data.map((v, i) => [(i / (data.length - 1)) * 100, 100 - v] as const);

export function smooth(p: readonly (readonly [number, number])[]) {
  return p.reduce((d, [x, y], i, a) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = a[i - 1];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
}

export const straight = (p: readonly (readonly [number, number])[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

/** Position of point i as CSS left/top. */
export const at = (data: number[], i: number) => ({ left: `${(i / (data.length - 1)) * 100}%`, top: `${100 - data[i]}%` });

export const mix = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, white)`;

/** A ring segment drawn with a dashed circle. Angles in turns of 100, starting at `start` degrees. */
export function Arc({
  cx,
  cy,
  r,
  w,
  color,
  len,
  start = -90,
  cap = "round",
  offset = 0,
}: {
  cx: number;
  cy: number;
  r: number;
  w: number;
  color: string;
  len: number;
  start?: number;
  cap?: "round" | "butt";
  offset?: number;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap={cap}
      pathLength={100}
      strokeDasharray={`${len} 100`}
      strokeDashoffset={-offset}
      transform={`rotate(${start} ${cx} ${cy})`}
    />
  );
}

/* ---------------------------------------------------------------- layout */

/** Headline block: optional caption, the big number, a change pill. */
export function Kpi({
  z,
  v,
  unit,
  caption,
  delta,
  down,
  note,
  extra,
}: {
  z: ChartSize;
  v: string;
  unit?: string;
  caption?: string;
  delta?: string;
  down?: boolean;
  note?: string;
  extra?: ReactNode;
}) {
  if (z === "tile") {
    return (
      <div className="flex shrink-0 items-center gap-2">
        <Value v={v} unit={unit} z={z} />
        {delta && <Pill down={down}>{delta}</Pill>}
      </div>
    );
  }
  return (
    <div className="shrink-0">
      {caption && <Caption className="mb-1.5">{caption}</Caption>}
      <Value v={v} unit={unit} z={z} />
      {extra}
      {delta && <Delta v={delta} down={down} note={note} className="mt-2" />}
    </div>
  );
}

/** Stacks the headline over the chart; on Wide puts them side by side. */
export function Body({ z, side, children }: { z: ChartSize; side: ReactNode; children: ReactNode }) {
  if (z !== "wide") {
    return (
      <>
        {side}
        {children}
      </>
    );
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 @2xl:flex-row @2xl:gap-8">
      <div className="flex min-w-0 shrink-0 flex-col justify-center gap-4 @2xl:w-[30%] @2xl:max-w-80">{side}</div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4">{children}</div>
    </div>
  );
}

/* ---------------------------------------------------------------- mini charts */

export function MiniBars({ data, color, active, rest = "#eceef2" }: { data: number[]; color: string; active?: number; rest?: string }) {
  return (
    <div className="absolute inset-0 flex items-end gap-[3px]">
      {data.map((v, i) => (
        <span
          key={i}
          className="flex-1 rounded-[3px]"
          style={{ height: `${Math.max(v, 4)}%`, background: active === undefined || i === active ? color : rest }}
        />
      ))}
    </div>
  );
}

export function MiniLine({ data, color, area = true }: { data: number[]; color: string; area?: boolean }) {
  const p = pts(data);
  return (
    <Stretch>
      {area && <path d={`${smooth(p)} L100,100 L0,100 Z`} fill={color} opacity="0.1" />}
      <path d={smooth(p)} fill="none" stroke={color} strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
    </Stretch>
  );
}

export function MiniMeter({ parts }: { parts: [number, string][] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-2.5 gap-1">
      {parts.map(([v, c], i) => (
        <span key={i} className="rounded-full" style={{ flex: v, background: c }} />
      ))}
    </div>
  );
}

/** A line drawn on the stretched 0–100 canvas with a constant stroke width. */
export function Line({ data, color, width = 2, dashed = false, curve = true, area }: { data: number[]; color: string; width?: number; dashed?: boolean; curve?: boolean; area?: string }) {
  const p = pts(data);
  const d = curve ? smooth(p) : straight(p);
  return (
    <Stretch>
      {area && <path d={`${d} L100,100 L0,100 Z`} fill={area} />}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "4 4" : undefined}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </Stretch>
  );
}

/** A round marker at point i of a 0–100 series. */
export function Dot({ data, i, color, hollow = false, size = 8 }: { data: number[]; i: number; color: string; hollow?: boolean; size?: number }) {
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{ ...at(data, i), width: size, height: size, background: hollow ? "white" : color, border: `2px solid ${hollow ? color : "white"}`, boxShadow: hollow ? undefined : `0 0 0 1px ${color}` }}
    />
  );
}
