import { useToast } from "../../context/ToastContext";
import { FiCheckCircle, FiInfo, FiAlertCircle, FiX } from "react-icons/fi";

const iconFor = (type) => {
  if (type === "success") return <FiCheckCircle className="text-success shrink-0" size={18} />;
  if (type === "error") return <FiAlertCircle className="text-danger shrink-0" size={18} />;
  return <FiInfo className="text-info shrink-0" size={18} />;
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
      {toasts.map((t) => (
        <div key={t.id} className="toast-enter flex items-center gap-3 bg-surface border border-border rounded-lg shadow-lg px-4 py-3">
          {iconFor(t.type)}
          <p className="text-sm text-ink flex-1">{t.message}</p>
          <button onClick={() => dismissToast(t.id)} aria-label="Dismiss">
            <FiX size={16} className="text-ink-mute hover:text-ink" />
          </button>
        </div>
      ))}
    </div>
  );
}
