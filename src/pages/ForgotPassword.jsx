import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../components/common/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Forgot Password — MediCore";
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/reset-password");
    }, 700);
  };

  return (
    <AuthLayout
      eyebrow="Account recovery"
      title="Losing access happens. Getting back in shouldn't be hard."
      subtitle="Enter your registered email and we'll send a link to reset your password."
    >
      <h2 className="font-display text-2xl font-bold text-ink mb-1">Forgot password?</h2>
      <p className="text-sm text-ink-mute mb-8">No worries, we'll send you reset instructions.</p>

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
                error ? "border-danger" : "border-border focus:border-primary"
              }`}
            />
          </div>
          {error && <span className="text-xs text-danger">{error}</span>}
        </label>

        <button type="submit" disabled={loading} className="bg-primary text-white rounded-lg py-3 text-sm font-semibold hover:bg-primary-dim transition-colors disabled:opacity-60 mt-2">
          {loading ? "Sending…" : "Recover Password"}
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
