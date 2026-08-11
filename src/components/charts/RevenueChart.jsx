import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { week: "Week 1", revenue: 285000 },
  { week: "Week 2", revenue: 342000 },
  { week: "Week 3", revenue: 298000 },
  { week: "Week 4", revenue: 401000 },
];

const formatK = (val) => `₹${(val / 1000).toFixed(0)}k`;

export default function RevenueChart() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5">
      <h3 className="font-display font-semibold text-ink mb-1">Monthly Revenue</h3>
      <p className="text-xs text-ink-mute mb-4">This month, by week</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ left: -10, right: 10, top: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="week" tick={{ fontSize: 12, fill: "var(--color-ink-mute)" }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatK} tick={{ fontSize: 12, fill: "var(--color-ink-mute)" }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(val) => [`₹${val.toLocaleString("en-IN")}`, "Revenue"]}
            contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }}
          />
          <Bar dataKey="revenue" fill="#0d9488" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
