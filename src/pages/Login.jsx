import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiMail, FiLock } from "react-icons/fi";
import AuthLayout from "../components/common/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    document.title = "Sign In — MediCore";
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address";
    if (password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setTimeout(() => {
      login(email);
      navigate("/");
    }, 700);
  };

  return (
    <AuthLayout
      eyebrow="Hospital Management System"
      title="Care coordinated, beautifully."
      subtitle="One dashboard for patients, doctors, appointments, beds, pharmacy and billing — built for the pace of a modern hospital."
    >
      <h2 className="font-display text-2xl font-bold text-ink mb-1">Welcome back</h2>
      <p className="text-sm text-ink-mute mb-8">Sign in to your MediCore account.</p>

      <form onSubmit={submit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink-dim">Email address</span>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" size={16} />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Mail"
              className={`w-full bg-surface-alt border rounded-lg pl-10 pr-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-ink-mute ${
                errors.email ? "border-danger" : "border-border focus:border-primary"
              }`}
            />
          </div>
          {errors.email && <span className="text-xs text-danger">{errors.email}</span>}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink-dim">Password</span>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" size={16} />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Your Password"
              className={`w-full bg-surface-alt border rounded-lg pl-10 pr-10 py-2.5 text-sm outline-none transition-colors placeholder:text-ink-mute ${
                errors.password ? "border-danger" : "border-border focus:border-primary"
              }`}
            />
            <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-mute hover:text-ink-dim" aria-label="Toggle password visibility">
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
          {errors.password && <span className="text-xs text-danger">{errors.password}</span>}
        </label>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-dim cursor-pointer">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-primary h-3.5 w-3.5" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm text-primary font-medium hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white rounded-lg py-3 text-sm font-semibold hover:bg-primary-dim transition-colors disabled:opacity-60 mt-2"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <p className="text-xs text-ink-mute text-center mt-6">
        Demo credentials are pre-filled — any password 6+ characters will work.
      </p>
    </AuthLayout>
  );
}
