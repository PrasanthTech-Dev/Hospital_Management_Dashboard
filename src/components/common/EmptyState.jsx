export default function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      {Icon && (
        <div className="h-14 w-14 rounded-full bg-surface-muted flex items-center justify-center mb-4">
          <Icon size={22} className="text-ink-mute" />
        </div>
      )}
      <h3 className="font-display text-base font-semibold text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink-mute max-w-xs mb-4">{message}</p>
      {action}
    </div>
  );
}
