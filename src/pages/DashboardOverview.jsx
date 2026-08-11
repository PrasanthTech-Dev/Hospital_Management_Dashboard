import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiUserCheck, FiCalendar, FiLayers, FiArrowRight } from "react-icons/fi";
import StatCard from "../components/dashboard/StatCard";
import { StatCardSkeleton, ChartSkeleton } from "../components/common/Skeletons";
import AdmissionsChart from "../components/charts/AdmissionsChart";
import DepartmentChart from "../components/charts/DepartmentChart";
import RevenueChart from "../components/charts/RevenueChart";
import Badge from "../components/common/Badge";
import { patients } from "../data/patients";
import { doctors } from "../data/doctors";
import { appointments } from "../data/appointments";
import { beds } from "../data/beds";
import { formatDate } from "../utils/format";
import { useAuth } from "../context/AuthContext";

export default function DashboardOverview() {
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    document.title = "Dashboard — MediCore";
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const admittedCount = patients.filter((p) => p.status === "Admitted" || p.status === "Critical" || p.status === "Under Observation").length;
  const availableDoctors = doctors.filter((d) => d.status === "Available").length;
  const todaysAppointments = appointments.filter((a) => a.date === "2026-08-07");
  const occupiedBeds = beds.filter((b) => b.status === "Occupied").length;
  const occupancyRate = Math.round((occupiedBeds / beds.length) * 100);

  const recentAppointments = [...appointments].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const criticalPatients = patients.filter((p) => p.status === "Critical").slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Good morning, {user?.name?.split(" ")[1] || "Doctor"} 👋</h1>
        <p className="text-sm text-ink-mute mt-1">Here's what's happening across the hospital today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard icon={FiUsers} label="Admitted Patients" value={admittedCount} trend="8.2%" trendUp accent="primary" />
            <StatCard icon={FiUserCheck} label="Doctors Available" value={availableDoctors} trend="2.1%" trendUp accent="teal" />
            <StatCard icon={FiCalendar} label="Today's Appointments" value={todaysAppointments.length} trend="4.5%" trendUp={false} accent="warning" />
            <StatCard icon={FiLayers} label="Bed Occupancy" value={`${occupancyRate}%`} trend="1.8%" trendUp accent="success" />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">{loading ? <ChartSkeleton /> : <AdmissionsChart />}</div>
        {loading ? <ChartSkeleton /> : <DepartmentChart />}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {loading ? <ChartSkeleton /> : <RevenueChart />}

        {/* Critical patients */}
        <div className="bg-surface border border-border rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">Critical Patients</h3>
            <Link to="/patients" className="text-xs text-primary font-medium flex items-center gap-1 hover:underline">
              View all <FiArrowRight size={12} />
            </Link>
          </div>
          {criticalPatients.length === 0 ? (
            <p className="text-sm text-ink-mute py-8 text-center">No critical patients at the moment.</p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {criticalPatients.map((p) => (
                <div key={p.id} className="flex items-center gap-3 py-3 first:pt-0">
                  <img src={p.avatar} alt={p.name} className="h-10 w-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{p.name}</p>
                    <p className="text-xs text-ink-mute">{p.condition} · Room {p.room}</p>
                  </div>
                  <Badge status={p.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent appointments */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-display font-semibold text-ink">Recent Appointments</h3>
          <Link to="/appointments" className="text-xs text-primary font-medium flex items-center gap-1 hover:underline">
            View all <FiArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt">
                <th className="text-left px-5 py-3 text-xs font-semibold text-ink-dim uppercase tracking-wide">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-ink-dim uppercase tracking-wide">Doctor</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-ink-dim uppercase tracking-wide">Date & Time</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-ink-dim uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-surface-alt transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <img src={a.patientAvatar} alt={a.patientName} className="h-8 w-8 rounded-full object-cover" />
                      <span className="font-medium text-ink">{a.patientName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-ink-dim">{a.doctorName}</td>
                  <td className="px-5 py-3.5 text-ink-dim">{formatDate(a.date)}, {a.time}</td>
                  <td className="px-5 py-3.5">
                    <Badge status={a.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
