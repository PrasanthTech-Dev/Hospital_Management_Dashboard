import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiSearch, FiBell, FiSun, FiMoon, FiChevronDown, FiLogOut, FiUser, FiSettings } from "react-icons/fi";
import { useSidebar } from "../../context/SidebarContext";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { notifications as initialNotifications } from "../../data/notifications";

export default function Topbar() {
  const { setMobileOpen } = useSidebar();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifs, setNotifs] = useState(initialNotifications);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifs.filter((n) => !n.read).length;

  useEffect(() => {
    const onClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border h-16 flex items-center px-4 md:px-6 gap-4">
      <button onClick={() => setMobileOpen(true)} className="lg:hidden text-ink-dim" aria-label="Open menu">
        <FiMenu size={22} />
      </button>

      <div className="relative hidden sm:block flex-1 max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" size={16} />
        <input
          placeholder="Search patients, doctors, records…"
          className="w-full bg-surface-alt border border-border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-primary transition-colors placeholder:text-ink-mute"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button onClick={toggleTheme} aria-label="Toggle theme" className="h-9 w-9 flex items-center justify-center rounded-lg text-ink-dim hover:bg-surface-alt transition-colors">
          {theme === "light" ? <FiMoon size={18} /> : <FiSun size={18} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            aria-label="Notifications"
            className="relative h-9 w-9 flex items-center justify-center rounded-lg text-ink-dim hover:bg-surface-alt transition-colors"
          >
            <FiBell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-danger text-white text-[9px] flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 bg-surface border border-border rounded-xl shadow-xl overflow-hidden fade-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <p className="font-display font-semibold text-sm text-ink">Notifications</p>
                <button onClick={markAllRead} className="text-xs text-primary hover:underline">
                  Mark all read
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifs.slice(0, 6).map((n) => (
                  <div key={n.id} className={`px-4 py-3 border-b border-border last:border-0 ${!n.read ? "bg-primary-soft/30" : ""}`}>
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />}
                      <div className={!n.read ? "" : "pl-3.5"}>
                        <p className="text-sm text-ink font-medium leading-snug">{n.title}</p>
                        <p className="text-xs text-ink-mute mt-0.5 leading-snug">{n.body}</p>
                        <p className="text-[11px] text-ink-mute mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/notifications"
                onClick={() => setNotifOpen(false)}
                className="block text-center py-2.5 text-xs font-medium text-primary hover:bg-surface-alt transition-colors"
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button onClick={() => setProfileOpen((o) => !o)} className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg hover:bg-surface-alt transition-colors">
            <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full object-cover" />
            <span className="hidden md:block text-sm font-medium text-ink">{user?.name?.split(" ").slice(0, 2).join(" ")}</span>
            <FiChevronDown size={14} className="hidden md:block text-ink-mute" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 w-56 bg-surface border border-border rounded-xl shadow-xl overflow-hidden fade-in">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-medium text-ink">{user?.name}</p>
                <p className="text-xs text-ink-mute">{user?.email}</p>
              </div>
              <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-dim hover:bg-surface-alt transition-colors">
                <FiUser size={15} /> My Profile
              </Link>
              <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-dim hover:bg-surface-alt transition-colors">
                <FiSettings size={15} /> Settings
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-danger hover:bg-danger-soft transition-colors border-t border-border"
              >
                <FiLogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
