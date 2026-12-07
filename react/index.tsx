// One component per chart card. Each draws itself at five sizes:
// "web" (default), "mobile", "tile" (dashboard 2×2), "wide" and "mini".
// Give it a box with a width and height; the card fills it.
import { FREE } from "./free";
import type { ChartSize } from "./ui";

export type { ChartSize };
export type ChartProps = { size?: ChartSize };
const ALL = { ...FREE };

export const Balance = ({ size = "web" }: ChartProps) => <>{ALL["balance"].render(size)}</>;
export const CheckOut = ({ size = "web" }: ChartProps) => <>{ALL["check-out"].render(size)}</>;
export const DailySteps = ({ size = "web" }: ChartProps) => <>{ALL["daily-steps"].render(size)}</>;
export const DonutKpi = ({ size = "web" }: ChartProps) => <>{ALL["donut-kpi"].render(size)}</>;
export const ExpenseBreakdown = ({ size = "web" }: ChartProps) => <>{ALL["expense-breakdown"].render(size)}</>;
export const HeartRateLastNight = ({ size = "web" }: ChartProps) => <>{ALL["heart-rate-last-night"].render(size)}</>;
export const MrrGrowth = ({ size = "web" }: ChartProps) => <>{ALL["mrr-growth"].render(size)}</>;
export const SalesByRegion = ({ size = "web" }: ChartProps) => <>{ALL["sales-by-region"].render(size)}</>;
export const SmartScale = ({ size = "web" }: ChartProps) => <>{ALL["smart-scale"].render(size)}</>;
export const SupportTickets = ({ size = "web" }: ChartProps) => <>{ALL["support-tickets"].render(size)}</>;
export const Uptime = ({ size = "web" }: ChartProps) => <>{ALL["uptime"].render(size)}</>;
export const Walking = ({ size = "web" }: ChartProps) => <>{ALL["walking"].render(size)}</>;
export const WebAnalytics = ({ size = "web" }: ChartProps) => <>{ALL["web-analytics"].render(size)}</>;
export const WebsiteTraffic = ({ size = "web" }: ChartProps) => <>{ALL["website-traffic"].render(size)}</>;
export const Activity = ({ size = "web" }: ChartProps) => <>{ALL["activity"].render(size)}</>;
export const HeartRateDay = ({ size = "web" }: ChartProps) => <>{ALL["heart-rate-day"].render(size)}</>;
export const Conversion = ({ size = "web" }: ChartProps) => <>{ALL["conversion"].render(size)}</>;
export const FinancialStatements = ({ size = "web" }: ChartProps) => <>{ALL["financial-statements"].render(size)}</>;
