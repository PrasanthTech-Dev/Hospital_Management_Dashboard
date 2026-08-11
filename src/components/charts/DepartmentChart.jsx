import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { patients } from "../../data/patients";

const COLORS = ["#2563eb", "#0d9488", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16", "#f43f5e"];

const deptCounts = patients.reduce((acc, p) => {
  acc[p.department] = (acc[p.department] || 0) + 1;
  return acc;
}, {});

const data = Object.entries(deptCounts).map(([name, value]) => ({ name, value }));

export default function DepartmentChart() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5">
      <h3 className="font-display font-semibold text-ink mb-1">Patients by Department</h3>
      <p className="text-xs text-ink-mute mb-2">Current distribution</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="var(--color-surface)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" iconSize={8} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
