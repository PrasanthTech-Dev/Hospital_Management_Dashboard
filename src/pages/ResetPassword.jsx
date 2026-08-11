import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff, FiCheckCircle, FiMail, FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../components/common/AuthLayout";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Reset Password — MediCore";
  }, []);

  const validate = () => {
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address";
    }
    if (password.length < 8) {
      errs.password = "Password must be at least 8 characters long";
    } else if (!/\d/.test(password)) {
      errs.password = "Password must contain at least one number";
    } else if (!/[A-Z]/.test(password)) {
      errs.password = "Password must contain at least one uppercase letter";
    }
    if (password !== confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 700);
  };

  if (done) {
    return (
      <AuthLayout
        eyebrow="Account recovery"
        title="Set a new password, get right back to the ward."
        subtitle="Your password has been updated successfully."
      >
        <div className="flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-full bg-success-soft flex items-center justify-center mb-5">
            <FiCheckCircle size={26} className="text-success" />
          </div>
          <h2 className="font-display text-2xl font-bold text-ink mb-2">Password reset</h2>
          <p className="text-sm text-ink-mute mb-8">Your password has been changed successfully. Sign in with your new password.</p>
          <button onClick={() => navigate("/login")} className="bg-primary text-white rounded-lg py-3 px-8 text-sm font-semibold hover:bg-primary-dim transition-colors w-full">
            Continue to Sign In
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      eyebrow="Account recovery"
      title="Set a new password, get right back to the ward."
      subtitle="Choose a strong password you haven't used before on MediCore."
    >
      <h2 className="font-display text-2xl font-bold text-ink mb-1">Reset password</h2>
      <p className="text-sm text-ink-mute mb-8">Your new password must be different from previous ones.</p>

      <form onSubmit={submit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink-dim">Email</span>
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
          <span className="text-xs font-medium text-ink-dim">New Password</span>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" size={16} />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Your New Password"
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

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-ink-dim">Confirm Password</span>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" size={16} />
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Your New Password"
              className={`w-full bg-surface-alt border rounded-lg pl-10 pr-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-ink-mute ${
                errors.confirmPassword ? "border-danger" : "border-border focus:border-primary"
              }`}
            />
          </div>
          {errors.confirmPassword && <span className="text-xs text-danger">{errors.confirmPassword}</span>}
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white rounded-lg py-3 text-sm font-semibold hover:bg-primary-dim transition-colors disabled:opacity-60 mt-2"
        >
          {loading ? "Resetting…" : "Reset Password"}
        </button>
      </form>

      <div className="text-center mt-6">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-primary transition-colors">
          <FiArrowLeft size={14} /> Back to sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
