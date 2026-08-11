import { FiArrowUp, FiArrowDown } from "react-icons/fi";

export default function StatCard({ icon: Icon, label, value, trend, trendUp, accent = "primary" }) {
  const accentStyles = {
    primary: "bg-primary-soft text-primary",
    teal: "bg-teal-soft text-teal",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-danger",
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className={`h-11 w-11 rounded-lg flex items-center justify-center ${accentStyles[accent]}`}>
          <Icon size={20} />
        </div>
        {trend && (
          <span className={`inline-flex items-center gap-1 text-xs font-semibold ${trendUp ? "text-success" : "text-danger"}`}>
            {trendUp ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />}
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="font-display text-2xl font-bold text-ink">{value}</p>
        <p className="text-sm text-ink-dim mt-0.5">{label}</p>
      </div>
    </div>
  );
}
