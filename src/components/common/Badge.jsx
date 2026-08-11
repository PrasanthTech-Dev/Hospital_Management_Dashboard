const statusStyles = {
  // Patient statuses
  Admitted: "bg-info-soft text-info",
  Discharged: "bg-surface-muted text-ink-dim",
  "Under Observation": "bg-warning-soft text-warning",
  Critical: "bg-danger-soft text-danger",
  // Doctor statuses
  Available: "bg-success-soft text-success",
  "On Leave": "bg-warning-soft text-warning",
  "In Surgery": "bg-danger-soft text-danger",
  "Off Duty": "bg-surface-muted text-ink-dim",
  // Appointment statuses
  Scheduled: "bg-info-soft text-info",
  Confirmed: "bg-success-soft text-success",
  Pending: "bg-warning-soft text-warning",
  Completed: "bg-success-soft text-success",
  Cancelled: "bg-danger-soft text-danger",
  "No Show": "bg-surface-muted text-ink-dim",
  // Bed statuses
  Occupied: "bg-danger-soft text-danger",
  Reserved: "bg-warning-soft text-warning",
  Maintenance: "bg-surface-muted text-ink-dim",
  // Pharmacy statuses
  "In Stock": "bg-success-soft text-success",
  "Low Stock": "bg-warning-soft text-warning",
  "Out of Stock": "bg-danger-soft text-danger",
  // Billing statuses
  Paid: "bg-success-soft text-success",
  Overdue: "bg-danger-soft text-danger",
  "Partially Paid": "bg-warning-soft text-warning",
};

export default function Badge({ status, children }) {
  const style = statusStyles[status] || "bg-surface-muted text-ink-dim";
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {children || status}
    </span>
  );
}
