import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", admissions: 18, discharges: 12 },
  { day: "Tue", admissions: 22, discharges: 16 },
  { day: "Wed", admissions: 15, discharges: 19 },
  { day: "Thu", admissions: 28, discharges: 14 },
  { day: "Fri", admissions: 24, discharges: 20 },
  { day: "Sat", admissions: 19, discharges: 22 },
  { day: "Sun", admissions: 12, discharges: 15 },
];

export default function AdmissionsChart() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-ink">Admissions vs Discharges</h3>
        <div className="flex items-center gap-4 text-xs text-ink-dim">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" /> Admissions
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal" /> Discharges
          </span>
        </div>
      </div>
      <p className="text-xs text-ink-mute mb-4">Last 7 days</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ left: -20, right: 10, top: 10 }} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--color-ink-mute)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "var(--color-ink-mute)" }} axisLine={false} tickLine={false} domain={[0, 50]} ticks={[0, 10, 20, 30, 40, 50]} />
          <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="admissions" fill="#2563eb" radius={[4, 4, 0, 0]} maxBarSize={16} />
          <Bar dataKey="discharges" fill="#0d9488" radius={[4, 4, 0, 0]} maxBarSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
