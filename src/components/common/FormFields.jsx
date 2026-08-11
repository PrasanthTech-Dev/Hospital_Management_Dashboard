export function TextField({ label, error, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-xs font-medium text-ink-dim">{label}</span>}
      <input
        {...props}
        className={`bg-surface-alt border rounded-lg px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-ink-mute ${
          error ? "border-danger" : "border-border focus:border-primary"
        }`}
      />
      {error && <span className="text-xs text-danger">{error}</span>}
    </label>
  );
}

export function SelectField({ label, error, options, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-xs font-medium text-ink-dim">{label}</span>}
      <select
        {...props}
        className={`bg-surface-alt border rounded-lg px-3.5 py-2.5 text-sm outline-none transition-colors ${
          error ? "border-danger" : "border-border focus:border-primary"
        }`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-danger">{error}</span>}
    </label>
  );
}

export function TextAreaField({ label, error, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-xs font-medium text-ink-dim">{label}</span>}
      <textarea
        {...props}
        className={`bg-surface-alt border rounded-lg px-3.5 py-2.5 text-sm outline-none transition-colors resize-none placeholder:text-ink-mute ${
          error ? "border-danger" : "border-border focus:border-primary"
        }`}
      />
      {error && <span className="text-xs text-danger">{error}</span>}
    </label>
  );
}
