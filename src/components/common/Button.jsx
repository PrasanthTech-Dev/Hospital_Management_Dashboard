const variants = {
  primary: "bg-primary text-white hover:bg-primary-dim shadow-sm",
  outline: "border border-border text-ink hover:bg-surface-muted",
  ghost: "text-ink-dim hover:bg-surface-muted hover:text-ink",
  danger: "bg-danger text-white hover:bg-red-700 shadow-sm",
  soft: "bg-primary-soft text-primary hover:bg-blue-200",
};

export default function Button({ as: Tag = "button", variant = "primary", size = "md", className = "", children, ...props }) {
  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2.5 text-sm gap-2",
    lg: "px-6 py-3 text-sm gap-2",
  };

  return (
    <Tag
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
