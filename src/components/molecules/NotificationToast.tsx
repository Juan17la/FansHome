import { useEffect, useState } from "react";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";

interface NotificationToastProps {
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
  onClose: () => void;
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorClasses = {
  success: "border-success/30 bg-success/10",
  error: "border-error/30 bg-error/10",
  warning: "border-warning/30 bg-warning/10",
  info: "border-primary/30 bg-primary/10",
};

const iconColors = {
  success: "text-success",
  error: "text-error",
  warning: "text-warning",
  info: "text-primary",
};

export function NotificationToast({
  type,
  message,
  duration = 5000,
  onClose,
}: NotificationToastProps) {
  const [visible, setVisible] = useState(false);
  const Icon = icons[type];

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 200);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm w-full border rounded-xl p-4 shadow-elevated transition-all duration-200
        ${colorClasses[type]}
        ${visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <Icon size={20} className={`shrink-0 ${iconColors[type]}`} />
        <p className="text-sm text-text-primary flex-1">{message}</p>
        <button
          onClick={() => {
            setVisible(false);
            setTimeout(onClose, 200);
          }}
          className="shrink-0 text-text-muted hover:text-text-secondary transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
