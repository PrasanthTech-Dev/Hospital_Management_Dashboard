import { NavLink } from "react-router-dom";
import {
  FiGrid, FiUsers, FiUserCheck, FiCalendar, FiLayers, FiPackage, FiFileText, FiX, FiActivity, FiChevronsLeft, FiChevronsRight, FiBell, FiSettings,
} from "react-icons/fi";
import { useSidebar } from "../../context/SidebarContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/patients", label: "Patients", icon: FiUsers },
  { to: "/doctors", label: "Doctors", icon: FiUserCheck },
  { to: "/appointments", label: "Appointments", icon: FiCalendar },
  { to: "/beds", label: "Bed Management", icon: FiLayers },
  { to: "/pharmacy", label: "Pharmacy", icon: FiPackage },
  { to: "/billing", label: "Billing", icon: FiFileText },
  { to: "/notifications", label: "Notification", icon: FiBell },
  { to: "/profile", label: "Settings", icon: FiSettings },
];

export default function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside
        className={`fixed lg:sticky top-0 h-screen bg-surface border-r border-border flex flex-col z-50 transition-all duration-300 ${
          collapsed ? "lg:w-[76px]" : "lg:w-64"
        } w-64 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <FiActivity className="text-white" size={17} />
            </div>
            {!collapsed && <span className="font-display font-bold text-ink whitespace-nowrap">MediCore</span>}
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-ink-mute" aria-label="Close menu">
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-primary-soft text-primary" : "text-ink-dim hover:bg-surface-alt hover:text-ink"
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={18} className="shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-3 hidden lg:block">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-ink-mute hover:bg-surface-alt hover:text-ink transition-colors text-sm"
          >
            {collapsed ? <FiChevronsRight size={18} /> : <><FiChevronsLeft size={18} /> Collapse</>}
          </button>
        </div>
      </aside>
    </>
  );
}
