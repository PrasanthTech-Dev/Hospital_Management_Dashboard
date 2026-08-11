import { FiActivity } from "react-icons/fi";

export default function AuthLayout({ eyebrow, title, subtitle, children }) {
  return (
    <div className="min-h-screen flex bg-surface-alt">
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden flex-col justify-between p-12">
        <div className="flex items-center gap-2 relative z-10">
          <div className="h-9 w-9 rounded-lg bg-white/15 flex items-center justify-center">
            <FiActivity className="text-white" size={19} />
          </div>
          <span className="font-display font-bold text-xl text-white">MediCore</span>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="text-xs uppercase tracking-widest text-blue-200 font-semibold mb-3">{eyebrow}</p>
          <h1 className="font-display text-4xl font-bold text-white leading-tight mb-4">{title}</h1>
          <p className="text-blue-100 text-sm leading-relaxed">{subtitle}</p>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[
            ["12,400+", "Patients treated"],
            ["340+", "Specialist doctors"],
            ["99.9%", "Uptime reliability"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-2xl font-bold text-white">{stat}</p>
              <p className="text-xs text-blue-200 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-white/5" />
        <svg viewBox="0 0 200 200" className="absolute bottom-10 right-10 h-40 w-40 opacity-10" fill="none">
          <path d="M100 20 L100 180 M20 100 L180 100" stroke="white" strokeWidth="14" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-10 justify-center">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <FiActivity className="text-white" size={19} />
            </div>
            <span className="font-display font-bold text-xl text-ink">MediCore</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
