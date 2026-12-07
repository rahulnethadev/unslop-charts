import type { ReactNode } from "react";
import {
  Arc,
  Body,
  Caption,
  Card,
  Cols,
  CYAN,
  Delta,
  Dot,
  GREEN,
  Kpi,
  Legend,
  Line,
  Mini,
  MiniBars,
  MiniLine,
  MiniMeter,
  ORANGE,
  Plot,
  PURPLE,
  RED,
  SKY,
  Stats,
  Tag,
  Value,
  at,
  mix,
  type ChartSize,
} from "./ui";

export type CardSpec = { name: string; description: string; render: (z: ChartSize) => ReactNode };

const small = (z: ChartSize) => z === "tile" || z === "mobile";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ---------------------------------------------------------------- data */

const BAL = [52, 68, 44, 60, 48, 92, 58];
const CHK = [40, 55, 48, 62, 35, 50, 58, 45, 66, 52, 38, 60, 47, 55, 70, 42, 57, 49, 85, 53, 44, 61, 50, 39, 58, 46, 63, 52];
const STEPS = [8240, 10610, 9120, 11830, 7420, 14302, 9180];
const HR = [64, 65, 67, 68, 71, 63, 62, 62, 60, 57, 56, 55, 51, 54, 52, 53, 55, 55, 58, 57, 57, 57, 55, 53, 51, 49, 50, 50, 49, 49, 54, 54, 55, 57, 61, 60, 61, 60, 61, 59, 59, 58, 59, 58, 61, 62, 64, 66].map((v) => ((v - 40) / 40) * 100);
const MRR = [182, 186, 191, 189, 198, 204, 209, 214, 222, 229, 238, 246].map((v) => ((v - 160) / 90) * 100);
const REGIONS: [string, string, number][] = [
  ["North America", "$1.24M", 42],
  ["Europe", "$812K", 27],
  ["Asia Pacific", "$596K", 20],
  ["Latin America", "$198K", 7],
  ["Middle East & Africa", "$121K", 4],
];
const WEIGHT = [77, 76.6, 76.2, 79, 78.5, 81, 79.6, 79.8, 81.5, 81.2, 83.4].map((v) => ((v - 70) / 20) * 100);
const TICKETS: [number, number, number][] = [
  [62, 36, 7],
  [58, 40, 5],
  [72, 36, 8],
  [54, 32, 5],
  [66, 38, 7],
  [48, 28, 5],
];
const WALK = [0, 0, 0, 0, 30, 45, 25, 40, 40, 0, 0, 25, 40, 80, 72, 40, 0, 35, 25, 25, 0, 0, 0, 0];
const VISITS = [42, 55, 48, 61, 39, 52, 70, 58, 45, 63, 51, 47, 66, 72, 54, 41, 59, 64, 50, 68, 75, 57, 49, 62, 53, 46, 71, 60, 55, 66];
const THIS_WEEK = [3120, 3540, 4380, 3890, 3650, 2980, 3188].map((v) => v / 50);
const LAST_WEEK = [2900, 3300, 3800, 3700, 3400, 2700, 3360].map((v) => v / 50);
const EXPENSES: [string, string, number, string][] = [
  ["Payroll", "$239.2k", 58, PURPLE],
  ["Cloud infra", "$57.7k", 14, CYAN],
  ["Marketing", "$49.5k", 12, ORANGE],
  ["Office & ops", "$33.0k", 8, RED],
  ["Other", "$33.0k", 8, "#d1d5db"],
];
const ACTIVITY: [string, number, string, string][] = [
  ["Walking", 14, "112 CAL", ORANGE],
  ["Running", 54, "818 CAL", CYAN],
  ["Workout", 32, "232 CAL", PURPLE],
];

/* ---------------------------------------------------------------- shared bits */

const HR_DAY = Array.from({ length: 44 }, (_, i) => {
  const lo = 10 + ((i * 37) % 9);
  return [lo, lo + 7 + ((i * 53) % 10)] as [number, number];
});
HR_DAY[17] = [8, 35];

function Donut({ parts, w = 13, children, className = "" }: { parts: [number, string][]; w?: number; children?: ReactNode; className?: string }) {
  let acc = 0;
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        {parts.map(([v, c], i) => {
          const off = acc;
          acc += v;
          return <Arc key={i} cx={50} cy={50} r={50 - w / 2} w={w} color={c} len={Math.max(v - 1.2, 0.5)} offset={off} cap="butt" />;
        })}
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center text-center">{children}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------- cards */

export const FREE: Record<string, CardSpec> = {
  balance: {
    name: "Balance",
    description: "Monthly bars with the current month and an average line",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Balance" icon="wallet" color={PURPLE} value="$20,245" delta="12%">
          <MiniBars data={BAL} color={PURPLE} active={5} />
        </Mini>
      ) : (
        <Card title="Balance" icon="wallet" color={PURPLE} menu="Monthly" z={z}>
          <Body z={z} side={<Kpi z={z} v="$20,245" delta="12%" note="vs last years" />}>
            <Plot x={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]} active={5} grid="none" z={z}>
              <Cols n={7} gap={small(z) ? "gap-1.5" : "gap-2.5"}>
                {BAL.map((v, i) => (
                  <div key={i} className="relative rounded-lg" style={{ height: `${v}%`, background: i === 5 ? PURPLE : "#eef0f3" }}>
                    {i === 5 && !small(z) && <span className="absolute inset-x-0 top-2 text-center text-[10px] font-semibold text-white">$15,750</span>}
                  </div>
                ))}
              </Cols>
              <div className="absolute inset-x-0 border-t border-dashed border-[#c4c8d0]" style={{ bottom: "62%" }}>
                <Tag className="absolute -top-2.5 left-0">Avg 6.8%</Tag>
              </div>
            </Plot>
          </Body>
        </Card>
      ),
  },

  "check-out": {
    name: "Check Out",
    description: "Daily checkouts as thin bars with one highlighted day",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Check Out" icon="cart" color={ORANGE} value="25,610" delta="9.25%" down>
          <MiniBars data={CHK} color={ORANGE} active={18} />
        </Mini>
      ) : (
        <Card title="Check Out" icon="cart" color={ORANGE} link="Full stats" z={z}>
          <Body z={z} side={<Kpi z={z} v="25,610" delta="9.25%" down note="vs last week" />}>
            <Plot x={["03-07", "10-14", "17-21", "24-28"]} grid="none" z={z}>
              <Cols n={CHK.length} gap={small(z) ? "gap-[3px]" : "gap-1.5"}>
                {CHK.map((v, i) => (
                  <div key={i} className="relative rounded-full" style={{ height: `${v}%`, background: i === 18 ? ORANGE : "#e9ebef" }}>
                    {i === 18 && <Tag bg={ORANGE} className="absolute -top-6 left-1/2 -translate-x-1/2">142</Tag>}
                  </div>
                ))}
              </Cols>
            </Plot>
          </Body>
        </Card>
      ),
  },

  "daily-steps": {
    name: "Daily Steps",
    description: "Steps per day against a goal line",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Daily Steps" icon="feet" color={GREEN} value="10,093" unit="avg">
          <MiniBars data={STEPS.map((v) => v / 150)} color={GREEN} />
        </Mini>
      ) : (
        <Card title="Daily Steps" icon="feet" color={GREEN} menu="This week" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "10,093", label: "Daily average" },
                  { v: "10,000", label: "Goal" },
                  { v: "14,302", label: "Best day", color: "#15803d" },
                ]}
              />
            }
          >
            <Plot y={["15k", "10k", "5k", "0"]} x={DAYS} z={z}>
              <Cols n={7} gap={small(z) ? "gap-1.5" : "gap-3"}>
                {STEPS.map((v, i) => (
                  <div key={i} className="relative rounded-md" style={{ height: `${(v / 15000) * 100}%`, background: v >= 10000 ? GREEN : "#c9f2d9" }}>
                    {i === 5 && z !== "tile" && <Tag className="absolute -top-6 left-1/2 -translate-x-1/2">14,302</Tag>}
                  </div>
                ))}
              </Cols>
              <span className="absolute inset-x-0 border-t-[1.5px] border-dashed border-[#22c55e]" style={{ bottom: "66.6%" }} />
            </Plot>
            {z !== "tile" && (
              <Legend
                z={z}
               
                items={[
                  ["Goal reached", GREEN],
                  ["Below goal", "#c9f2d9"],
                ]}
              />
            )}
          </Body>
        </Card>
      ),
  },

  "donut-kpi": {
    name: "Donut KPI",
    description: "One percentage with a donut and a change pill",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Wishkas" icon="pie" color={PURPLE} value="78.19%" delta="1.25%">
          <MiniMeter parts={[[78, PURPLE], [22, "#eceef2"]]} />
        </Mini>
      ) : (
        <Card title="Wishkas" icon="pie" color={PURPLE} z={z}>
          <div className={`flex min-h-0 flex-1 items-center justify-between ${z === "wide" ? "gap-16 px-4" : "gap-4"}`}>
            <div className="flex min-w-0 flex-col justify-center">
              <Value v="78.19%" z={z === "tile" ? "tile" : "web"} />
              <Caption className="mt-1.5 text-[#9ca3af]">Jan, 2022</Caption>
              <p className={`text-[12px] text-[#6b7280] ${z === "tile" ? "mt-3" : "mt-6"}`}>
                Remaining <span className="font-semibold text-[#1f2937]">3,992</span>
              </p>
              <Delta v="1.25%" note={z === "mobile" ? undefined : "vs last month"} className="mt-1.5" />
            </div>
            <Donut
              parts={[
                [78.19, PURPLE],
                [21.81, "#eceef2"],
              ]}
              w={26}
              className={`shrink-0 ${z === "mobile" ? "w-24" : z === "tile" ? "w-28" : "w-[124px]"}`}
            />
          </div>
        </Card>
      ),
  },

  "expense-breakdown": {
    name: "Expense Breakdown",
    description: "Donut of spend by category with a value list",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Operating Expenses" icon="receipt" color={PURPLE} value="$412,380" delta="3.1%" down>
          <MiniMeter parts={EXPENSES.map(([, , p, c]) => [p, c])} />
        </Mini>
      ) : (
        <Card title="Operating Expenses" icon="receipt" color={PURPLE} menu="Nov 2026" z={z}>
          <Body z={z} side={<Kpi z={z} v="$412,380" caption="Total · Nov 2026" delta="3.1%" down note="vs Oct" />}>
            <div className={`flex min-h-0 flex-1 items-center ${z === "tile" ? "gap-4" : "gap-5"}`}>
              <Donut parts={EXPENSES.map(([, , p, c]) => [p, c])} w={11} className="h-full max-h-40 shrink-0">
                {!small(z) && (
                  <span>
                    <span className="block text-[15px] font-semibold tracking-tight">$412k</span>
                    <span className="block text-[11px] text-[#9ca3af]">this month</span>
                  </span>
                )}
              </Donut>
              <ul className={`min-w-0 flex-1 ${z === "tile" ? "space-y-1 text-[11px]" : "space-y-1.5 text-[12px]"}`}>
                {EXPENSES.map(([l, v, p, c]) => (
                  <li key={l} className="flex items-center gap-2">
                    <span className="size-2 shrink-0 rounded-full" style={{ background: c }} />
                    <span className="min-w-0 flex-1 truncate text-[#4b5563]">{l}</span>
                    {!small(z) && <span className="font-medium tabular-nums">{v}</span>}
                    <span className="w-8 text-right text-[#9ca3af] tabular-nums">{p}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Body>
        </Card>
      ),
  },

  "heart-rate-last-night": {
    name: "Heart Rate Last Night",
    description: "Overnight heart rate line with average, min and max",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Heart Rate" icon="heart" color={RED} value="58" unit="bpm">
          <MiniLine data={HR} color={RED} area={false} />
        </Mini>
      ) : (
        <Card title="Heart Rate Last Night" icon="heart" color={RED} link="Details" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "58", unit: "bpm", label: "Average" },
                  { v: "49", unit: "bpm", label: "Min" },
                  { v: "72", unit: "bpm", label: "Max" },
                ]}
              />
            }
          >
            <Plot y={["80", "60", "40"]} z={z}>
              <Line data={HR} color={RED} width={1.6} curve={false} />
            </Plot>
            <div className="-mt-2 ml-10 flex shrink-0 items-center justify-between text-[10px] text-[#9ca3af]">
              <span>01:34</span>
              <span className="mx-3 flex flex-1 justify-between">
                {Array.from({ length: 9 }, (_, i) => (
                  <span key={i} className="size-[3px] rounded-full bg-[#d1d5db]" />
                ))}
              </span>
              <span>08:17</span>
            </div>
          </Body>
        </Card>
      ),
  },

  "mrr-growth": {
    name: "MRR Growth",
    description: "Recurring revenue line with area and an end-point label",
    render: (z) =>
      z === "mini" ? (
        <Mini title="MRR Growth" icon="trend" color={PURPLE} value="$246,180" delta="35.2%">
          <MiniLine data={MRR} color={PURPLE} />
        </Mini>
      ) : (
        <Card title="MRR Growth" icon="trend" color={PURPLE} menu="Monthly" z={z}>
          <Body z={z} side={<Kpi z={z} v="$246,180" caption="Monthly recurring revenue · Dec 2026" delta="35.2%" note="vs Dec 2025" />}>
            <Plot y={["250k", "220k", "190k", "160k"]} x={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]} z={z}>
              <svg className="absolute size-0" aria-hidden>
                <defs>
                  <linearGradient id="mrr-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={PURPLE} stopOpacity="0.18" />
                    <stop offset="1" stopColor={PURPLE} stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <Line data={MRR} color={PURPLE} area="url(#mrr-fill)" />
              <Dot data={MRR} i={11} color={PURPLE} hollow size={10} />
              <Tag className="absolute -translate-x-[115%] -translate-y-1/2" style={at(MRR, 11)}>
                $246.2k
              </Tag>
            </Plot>
          </Body>
        </Card>
      ),
  },

  "sales-by-region": {
    name: "Sales by Region",
    description: "Ranked regions with share bars",
    render: (z) => {
      if (z === "mini")
        return (
          <Mini title="Sales by Region" icon="globe" color={PURPLE} value="$2.97M" delta="18.6%">
            <MiniMeter parts={REGIONS.map(([, , p], i) => [p, i === 0 ? PURPLE : "#a8a2f0"])} />
          </Mini>
        );
      const rows = REGIONS.slice(0, z === "tile" ? 3 : z === "mobile" ? 4 : 5);
      return (
        <Card title="Sales by Region" icon="globe" color={PURPLE} menu="FY 2026" z={z}>
          <Body z={z} side={<Kpi z={z} v="$2.97M" caption="Total sales · FY 2026" delta="18.6%" note="YoY" />}>
            <ul className={`flex min-h-0 flex-1 flex-col justify-center ${z === "tile" ? "gap-2" : "gap-3"}`}>
              {rows.map(([l, v, p], i) => (
                <li key={l} className={z === "wide" && i >= 3 ? "hidden @2xl:block" : undefined}>
                  <p className="flex items-baseline justify-between gap-3 text-[12px]">
                    <span className="truncate text-[#1f2937]">{l}</span>
                    <span className="shrink-0 font-semibold text-[#1f2937] tabular-nums">
                      {v} · {p}%
                    </span>
                  </p>
                  <div className="mt-1.5 h-1.5 rounded-full bg-[#f1f2f4]">
                    <div className="h-full rounded-full" style={{ width: `${(p / 42) * 100}%`, background: i === 0 ? PURPLE : "#a8a2f0" }} />
                  </div>
                </li>
              ))}
            </ul>
          </Body>
        </Card>
      );
    },
  },

  "smart-scale": {
    name: "Smart Scale",
    description: "Weight trend over the week with a BMI note",
    render: (z) => {
      if (z === "mini")
        return (
          <Mini title="Smart Scale" icon="scale" color={SKY} value="83" unit="kg" delta="23%">
            <MiniLine data={WEIGHT} color={SKY} />
          </Mini>
        );
      const stats = (
        <Stats
          z={z}
          items={[
            { v: "↑23%", label: "Last week", color: "#16a34a" },
            { v: "83", unit: "kg", label: "Current weight" },
            { v: "92", unit: "kg", label: "Target weight" },
          ]}
        />
      );
      const bmi = z !== "tile" && (
        <div className="flex shrink-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#7dd3fc] text-[11px] font-semibold text-[#0c4a6e]">BMI</span>
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-semibold">Body mass index 24,1</span>
            <span className="block text-[12px] text-[#6b7280]">Normal</span>
          </span>
        </div>
      );
      return (
        <Card title="Smart Scale" icon="scale" color={SKY} link="Full stats" z={z}>
          <Body
            z={z}
            side={
              <>
                {stats}
                {z === "wide" && bmi}
              </>
            }
          >
            <Plot y={["90", "80", "70"]} x={["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]} spread grid="dotted" z={z}>
              <Line data={WEIGHT} color={SKY} width={1.75} curve={false} />
              {WEIGHT.map((_, i) => (
                <Dot key={i} data={WEIGHT} i={i} color={SKY} size={6} />
              ))}
            </Plot>
            {z !== "wide" && bmi}
          </Body>
        </Card>
      );
    },
  },

  "support-tickets": {
    name: "Support Tickets",
    description: "Weekly tickets stacked by priority",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Support Tickets" icon="ticket" color={RED} value="638" unit="tickets">
          <MiniBars data={TICKETS.map(([a, b, c]) => ((a + b + c) / 150) * 100)} color="#fdba74" />
        </Mini>
      ) : (
        <Card title="Support Tickets" icon="ticket" color={RED} menu="Weekly" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "638", label: "Last 6 weeks" },
                  { v: "4h 12m", label: "Avg. resolution" },
                  { v: "96.4%", label: "SLA met", color: "#16a34a" },
                ]}
              />
            }
          >
            <Plot y={["150", "100", "50", "0"]} x={["W45", "W46", "W47", "W48", "W49", "W50"]} z={z}>
              <Cols n={6} gap="gap-2">
                {TICKETS.map((t, i) => (
                  <div key={i} className="mx-auto flex w-[62%] flex-col-reverse gap-[2px]" style={{ height: `${(t.reduce((a, b) => a + b) / 150) * 100}%` }}>
                    {t.map((v, j) => (
                      <span key={j} className="rounded-[3px]" style={{ flex: v, background: ["#e2e8f0", "#fdba74", RED][j] }} />
                    ))}
                  </div>
                ))}
              </Cols>
            </Plot>
            {z !== "tile" && (
              <Legend
                z={z}
                items={[
                  ["High", RED],
                  ["Medium", "#fdba74"],
                  ["Low", "#e2e8f0"],
                ]}
              />
            )}
          </Body>
        </Card>
      ),
  },

  uptime: {
    name: "Uptime",
    description: "Thirty days of status bars with incidents",
    render: (z) => {
      const bar = (i: number) => (i === 11 ? ORANGE : i === 23 ? RED : GREEN);
      if (z === "mini")
        return (
          <Mini title="API Uptime" icon="server" color={GREEN} value="99.97%">
            <div className="absolute inset-0 flex gap-[2px]">
              {Array.from({ length: 30 }, (_, i) => (
                <span key={i} className="flex-1 rounded-full" style={{ background: bar(i) }} />
              ))}
            </div>
          </Mini>
        );
      return (
        <Card title="API Uptime" icon="server" color={GREEN} z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "99.97%", label: "Last 30 days" },
                  { v: "2", label: "Incidents" },
                  { v: "182", unit: "ms", label: "Avg. latency" },
                ]}
              />
            }
          >
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className={`flex min-h-0 flex-1 ${small(z) ? "max-h-12 gap-[3px]" : "max-h-16 gap-1"}`}>
                {Array.from({ length: 30 }, (_, i) => (
                  <span key={i} className="flex-1 rounded-full" style={{ background: bar(i) }} />
                ))}
              </div>
              <p className="mt-2 flex justify-between text-[11px] text-[#9ca3af]">
                <span>30 days ago</span>
                <span>Today</span>
              </p>
            </div>
            {z !== "tile" && (
              <Legend
                z={z}
                items={[
                  ["Operational", GREEN],
                  ["Degraded", ORANGE],
                  ["Outage", RED],
                ]}
              />
            )}
          </Body>
        </Card>
      );
    },
  },

  walking: {
    name: "Walking",
    description: "Calories burned by hour",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Walking" icon="feet" color={GREEN} value="1848" unit="kcal" delta="23%">
          <MiniBars data={WALK} color={GREEN} />
        </Mini>
      ) : (
        <Card title="Walking" icon="feet" color={GREEN} link="Full stats" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "↑ 23%", label: "Than yesterday", color: "#16a34a" },
                  { v: "1848", unit: "kcal", label: "Total burned" },
                  { v: "247", unit: "kcal", label: "Daily avg" },
                ]}
              />
            }
          >
            <Plot y={["2 000", "1 000", "0"]} x={["6 AM", "8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "NOW"]} spread z={z}>
              <Cols n={WALK.length} gap={small(z) ? "gap-[3px]" : "gap-1.5"}>
                {WALK.map((v, i) => (
                  <span key={i} className="rounded-full" style={{ height: v ? `${v}%` : "4%", background: v ? GREEN : "#e5e7eb" }} />
                ))}
              </Cols>
            </Plot>
          </Body>
        </Card>
      ),
  },

  "web-analytics": {
    name: "Web Analytics",
    description: "Daily visits with three headline numbers",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Web Analytics" icon="chart" color={ORANGE} value="803k" unit="views" delta="12%">
          <MiniBars data={VISITS} color={ORANGE} />
        </Mini>
      ) : (
        <Card title="Web Analytics" icon="chart" color={ORANGE} menu="Per day" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                top
                items={[
                  { v: "1m 35s", label: "Visit duration", delta: "12%", down: true },
                  { v: "803k", label: "Total page views", delta: "12%" },
                  { v: "120k", label: "Unique visitors", delta: "12%" },
                ]}
              />
            }
          >
            <Plot y={["80k", "40k", "0"]} x={["01", "08", "15", "22", "30"]} spread z={z}>
              <Cols n={VISITS.length} gap={small(z) ? "gap-[2px]" : "gap-1"}>
                {VISITS.map((v, i) => (
                  <span key={i} className="rounded-t-[3px]" style={{ height: `${v}%`, background: ORANGE }} />
                ))}
              </Cols>
            </Plot>
          </Body>
        </Card>
      ),
  },

  "website-traffic": {
    name: "Website Traffic",
    description: "This week's sessions against last week",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Website Traffic" icon="globe" color={SKY} value="24,748" delta="6.8%">
          <MiniLine data={THIS_WEEK} color={SKY} />
        </Mini>
      ) : (
        <Card title="Website Traffic" icon="globe" color={SKY} menu="This week" z={z}>
          <Body z={z} side={<Kpi z={z} v="24,748" caption="Sessions this week" delta="6.8%" note="vs last week" />}>
            <Plot y={["5k", "2.5k", "0"]} x={DAYS} spread z={z}>
              <Line data={LAST_WEEK} color="#c4c8d0" width={1.5} dashed />
              <Line data={THIS_WEEK} color={SKY} area={mix(SKY, 10)} />
              {THIS_WEEK.map((_, i) => (
                <Dot key={i} data={THIS_WEEK} i={i} color={SKY} size={i === 2 ? 10 : 7} />
              ))}
              <Tag className="absolute -translate-x-1/2 -translate-y-[160%]" style={at(THIS_WEEK, 2)}>
                4,380
              </Tag>
            </Plot>
            {z !== "tile" && (
              <Legend
                z={z}
               
                items={[
                  ["This week", SKY],
                  ["Last week", "#c4c8d0"],
                ]}
              />
            )}
          </Body>
        </Card>
      ),
  },

  activity: {
    name: "Activity",
    description: "Split bar of activity types with calories",
    render: (z) =>
      z === "mini" ? (
        <Mini title="Activity" icon="pulse" color={PURPLE} value="127" unit="hrs">
          <MiniMeter parts={ACTIVITY.map(([, p, , c]) => [p, c])} />
        </Mini>
      ) : (
        <Card title="Activity" icon="pulse" color={PURPLE} link="Full stats" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                items={[
                  { v: "127", unit: "HRS", label: "Consumed" },
                  { v: "80", unit: "CAL", label: "Remaining" },
                  { v: "80", unit: "CAL", label: "Target weight" },
                ]}
              />
            }
          >
            <div className={`flex min-h-0 flex-1 flex-col justify-center ${z === "tile" ? "gap-2.5" : "gap-4"}`}>
              <div className="flex h-3.5 gap-1">
                {ACTIVITY.map(([l, p, , c]) => (
                  <span key={l} className="rounded-[4px]" style={{ flex: p, background: c }} />
                ))}
              </div>
              <Stats z={z} top items={ACTIVITY.map(([l, p, v, c]) => ({ v: v.split(" ")[0], unit: "CAL", label: z === "tile" ? l : `${l} (${p}%)`, dot: c }))} />
            </div>
          </Body>
        </Card>
      ),
  },
  "heart-rate-day": {
    name: "Heart Rate Today",
    description: "A day of heart-rate ranges against the weekly baseline",
    render: (z) => {
      if (z === "mini")
        return (
          <Mini title="Heart Rate" icon="heart" color={RED} value="94-127" unit="BPM">
            <MiniBars data={HR_DAY.map(([, h]) => (h / 40) * 100)} color={RED} />
          </Mini>
        );
      return (
        <Card title="Heart Rate" icon="heart" color={RED} link="Full stats" z={z}>
          <Body
            z={z}
            side={
              <Stats
                z={z}
                top
                items={[
                  { v: "94-127", unit: "BPM", label: "Avg today" },
                  { v: "80-124", unit: "BPM", label: "7-day baseline" },
                ]}
              />
            }
          >
            <Plot y={["40", "20", "0"]} x={["6 AM", "8 AM", "10 AM", "12 AM", "2 AM", "4 AM"]} spread grid="dotted" z={z}>
              <Cols n={HR_DAY.length} gap="gap-0" align="items-stretch">
                {HR_DAY.map(([lo, hi], i) => (
                  <div key={i} className="relative">
                    <span className="absolute left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-[#e8264a]" style={{ bottom: `${(lo / 40) * 100}%`, top: `${100 - (hi / 40) * 100}%` }} />
                    {i === 17 && (
                      <>
                        <span className="absolute left-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8264a]" style={{ top: `${100 - (hi / 40) * 100}%` }} />
                        {z !== "tile" && (
                          <span className="absolute left-1/2 -translate-x-1/2 -translate-y-[170%] text-[9px] font-medium whitespace-nowrap text-[#e8264a]" style={{ top: `${100 - (hi / 40) * 100}%` }}>
                            175 BPM
                          </span>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </Cols>
            </Plot>
          </Body>
        </Card>
      );
    },
  },

  conversion: {
    name: "Conversion",
    description: "Overlapping bubbles sized by conversions per location",
    render: (z) => {
      const bubbles = (
        <svg viewBox="0 0 200 160" className="size-full">
          <circle cx="98" cy="80" r="76" fill="#f7f7f8" stroke="#ececef" />
          <circle cx="62" cy="72" r="30" fill="#5b4fe0" />
          <circle cx="130" cy="66" r="44" fill="#4cc9e6" />
          <circle cx="96" cy="120" r="21" fill="#f0506e" />
          <g fill="white" fontWeight="500" textAnchor="middle" fontFamily="inherit">
            <text x="62" y="79" fontSize="19">109</text>
            <text x="130" y="76" fontSize="27">320</text>
            <text x="96" y="125" fontSize="13">45</text>
          </g>
        </svg>
      );
      if (z === "mini")
        return (
          <Mini title="Conversion" icon="swap" color={CYAN} value="474">
            <MiniMeter parts={[[109, "#5b4fe0"], [45, "#f0506e"], [320, "#4cc9e6"]]} />
          </Mini>
        );
      return (
        <Card title="Conversion" icon="swap" color={CYAN} z={z}>
          <div className={`flex min-h-0 flex-1 ${z === "wide" ? "flex-row-reverse items-center justify-center gap-16" : "flex-col items-center gap-3"}`}>
            <div className={z === "wide" ? "aspect-[5/4] h-full" : "min-h-0 w-full flex-1"}>{bubbles}</div>
            <Legend
              z={z}
              className={z === "wide" ? "flex-col !items-start" : "justify-center"}
              items={[
                ["Sleman", "#5b4fe0"],
                ["Gejayan", "#f0506e"],
                ["Bantul", "#4cc9e6"],
              ]}
            />
          </div>
        </Card>
      );
    },
  },

  "financial-statements": {
    name: "Financial Statements",
    description: "Balance bars with spending as floating steps",
    render: (z) => {
      const cols: [boolean, number, number][] = [
        [true, 0, 45],
        [false, 70, 9],
        [false, 40, 9],
        [true, 0, 72],
        [false, 85, 9],
        [false, 58, 9],
        [true, 0, 32],
      ];
      if (z === "mini")
        return (
          <Mini title="Financial Statements" icon="receipt" color={GREEN} value="$4,910.90">
            <MiniBars data={cols.map(([g, b, h]) => (g ? h : b + h))} color={GREEN} />
          </Mini>
        );
      return (
        <Card title="Financial Statements" icon="receipt" color={GREEN} z={z}>
          <Body
            z={z}
            side={
              <div className="shrink-0">
                <Value v="$4,910.90" z={z} />
                <Legend
                  z={z}
                  className="mt-2"
                  items={[
                    ["Starting balance", GREEN],
                    ["Spending", "#e5e7eb"],
                  ]}
                />
              </div>
            }
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="relative min-h-0 flex-1">
                <Cols n={7} gap={small(z) ? "gap-2" : "gap-3"} align="items-stretch">
                  {cols.map(([g, b, h], i) => (
                    <div key={i} className="relative">
                      <span className={`absolute inset-x-0 ${g ? "rounded-[7px]" : "rounded-full"}`} style={{ bottom: `${b}%`, height: `${h}%`, background: g ? GREEN : "#eceef2" }} />
                    </div>
                  ))}
                </Cols>
              </div>
              <div className="mt-2 grid grid-cols-7 text-center text-[11px]">
                {["Q2", "Q2", "Q2", "Q3", "Q3", "Q3", "Q4"].map((q, i) => (
                  <span key={i} className={cols[i][0] ? "font-semibold text-[#1f2937]" : "text-[#c0c4cc]"}>
                    {q}
                  </span>
                ))}
              </div>
            </div>
          </Body>
        </Card>
      );
    },
  },

};
