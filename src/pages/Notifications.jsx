import { useEffect, useState } from "react";
import { FiCalendar, FiAlertTriangle, FiLayers, FiFileText, FiUsers, FiSettings, FiUserCheck, FiBell, FiCheck } from "react-icons/fi";
import { notifications as initialNotifications } from "../data/notifications";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

const iconMap = {
  appointment: { icon: FiCalendar, color: "text-primary bg-primary-soft" },
  alert: { icon: FiAlertTriangle, color: "text-warning bg-warning-soft" },
  bed: { icon: FiLayers, color: "text-teal bg-teal-soft" },
  billing: { icon: FiFileText, color: "text-danger bg-danger-soft" },
  patient: { icon: FiUsers, color: "text-info bg-info-soft" },
  system: { icon: FiSettings, color: "text-ink-mute bg-surface-muted" },
  doctor: { icon: FiUserCheck, color: "text-success bg-success-soft" },
};

const filters = ["All", "Unread", "appointment", "alert", "bed", "billing", "patient", "doctor", "system"];

export default function Notifications() {
  const [notifs, setNotifs] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.title = "Notifications — MediCore";
  }, []);

  const filtered = notifs.filter((n) => {
    if (filter === "All") return true;
    if (filter === "Unread") return !n.read;
    return n.type === filter;
  });

  const markRead = (id) => setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Notifications</h1>
          <p className="text-sm text-ink-mute mt-1">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
        </div>
        <Button variant="outline" onClick={markAllRead}>
          <FiCheck size={15} /> Mark all as read
        </Button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border capitalize transition-colors ${
              filter === f ? "bg-primary text-white border-primary" : "border-border text-ink-dim hover:bg-surface-alt"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={FiBell} title="You're all caught up" message="No notifications match this filter." />
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((n) => {
              const meta = iconMap[n.type] || iconMap.system;
              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-surface-alt ${!n.read ? "bg-primary-soft/20" : ""}`}
                >
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${meta.color}`}>
                    <meta.icon size={17} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-ink">{n.title}</p>
                      {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-sm text-ink-mute mt-0.5">{n.body}</p>
                    <p className="text-xs text-ink-mute mt-1.5">{n.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
