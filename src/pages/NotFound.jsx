import { Link } from "react-router-dom";
import { FiActivity } from "react-icons/fi";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-alt px-4 text-center">
      <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center mb-6">
        <FiActivity className="text-white" size={24} />
      </div>
      <p className="font-display text-7xl font-bold text-primary mb-2">404</p>
      <h1 className="font-display text-xl font-semibold text-ink mb-2">Page not found</h1>
      <p className="text-sm text-ink-mute mb-8 max-w-sm">The page you're looking for doesn't exist or may have been moved.</p>
      <Button as={Link} to="/">Back to Dashboard</Button>
    </div>
  );
}
