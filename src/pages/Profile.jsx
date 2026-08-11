import { useEffect, useState } from "react";
import { FiCamera, FiLock, FiBell, FiUser } from "react-icons/fi";
import { TextField } from "../components/common/FormFields";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";

const tabs = [
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "security", label: "Security", icon: FiLock },
  { id: "notifications", label: "Notifications", icon: FiBell },
];

export default function Profile() {
  const [tab, setTab] = useState("profile");
  const { user } = useAuth();
  const { theme } = useTheme();
  const toastCtx = useToast();

  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "+91 98765 43210", role: user?.role || "" });
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [prefs, setPrefs] = useState({ email: true, sms: false, push: true, appointmentReminders: true });

  useEffect(() => {
    document.title = "My Profile — MediCore";
  }, []);

  const saveProfile = (e) => {
    e.preventDefault();
    toastCtx.showToast("Profile updated successfully", "success");
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (passwordForm.next.length < 8) {
      toastCtx.showToast("New password must be at least 8 characters", "error");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      toastCtx.showToast("Passwords do not match", "error");
      return;
    }
    toastCtx.showToast("Password changed successfully", "success");
    setPasswordForm({ current: "", next: "", confirm: "" });
  };

  const savePrefs = () => toastCtx.showToast("Notification preferences saved", "success");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">My Profile</h1>
        <p className="text-sm text-ink-mute mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 shrink-0">
          <div className="bg-surface border border-border rounded-xl p-5 flex flex-col items-center text-center mb-4">
            <div className="relative">
              <img src={user?.avatar} alt={user?.name} className="h-20 w-20 rounded-full object-cover" />
              <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center border-2 border-surface" aria-label="Change photo">
                <FiCamera size={12} />
              </button>
            </div>
            <p className="font-display font-semibold text-ink mt-3">{user?.name}</p>
            <p className="text-xs text-ink-mute">{user?.role}</p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-2 flex lg:flex-col gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  tab === t.id ? "bg-primary-soft text-primary" : "text-ink-dim hover:bg-surface-alt"
                }`}
              >
                <t.icon size={15} /> {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-surface border border-border rounded-xl p-6">
          {tab === "profile" && (
            <form onSubmit={saveProfile} className="flex flex-col gap-4 max-w-lg">
              <h2 className="font-display font-semibold text-ink mb-1">Personal Information</h2>
              <TextField label="Full Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter Your Full Name" />
              <TextField label="Email Address" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="Enter Your Email" />
              <TextField label="Phone Number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="Enter Your Phone Number" />
              <TextField label="Role" value={form.role} disabled className="opacity-60" />
              <Button type="submit" className="self-start mt-2">Save Changes</Button>
            </form>
          )}

          {tab === "security" && (
            <form onSubmit={changePassword} className="flex flex-col gap-4 max-w-lg">
              <h2 className="font-display font-semibold text-ink mb-1">Change Password</h2>
              <TextField label="Current Password" type="password" value={passwordForm.current} onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))} placeholder="Enter Current Password" />
              <TextField label="New Password" type="password" value={passwordForm.next} onChange={(e) => setPasswordForm((f) => ({ ...f, next: e.target.value }))} placeholder="Enter New Password" />
              <TextField label="Confirm New Password" type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))} placeholder="Confirm New Password" />
              <Button type="submit" className="self-start mt-2">Update Password</Button>
            </form>
          )}

          {tab === "notifications" && (
            <div className="flex flex-col gap-5 max-w-lg">
              <h2 className="font-display font-semibold text-ink mb-1">Notification Preferences</h2>
              {[
                ["email", "Email Notifications", "Receive updates via email"],
                ["sms", "SMS Notifications", "Receive urgent alerts via SMS"],
                ["push", "Push Notifications", "Browser push notifications"],
                ["appointmentReminders", "Appointment Reminders", "Reminders before scheduled appointments"],
              ].map(([key, label, desc]) => (
                <label key={key} className="flex items-center justify-between gap-4 py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-ink">{label}</p>
                    <p className="text-xs text-ink-mute">{desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
                    className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${prefs[key] ? "bg-primary" : "bg-surface-muted"}`}
                  >
                    <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${prefs[key] ? "translate-x-6" : "translate-x-1"}`} />
                  </button>
                </label>
              ))}
              <Button onClick={savePrefs} className="self-start mt-2">Save Preferences</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
