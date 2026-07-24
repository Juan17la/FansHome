import type { ReactNode } from "react";

interface StatBadgeProps {
  icon: ReactNode;
  count: number | string;
  label?: string;
}

export function StatBadge({ icon, count, label }: StatBadgeProps) {
  return (
    <div className="flex items-center gap-1.5 text-text-muted">
      <span className="shrink-0">{icon}</span>
      <span className="text-xs font-medium">
        {typeof count === "number" ? formatCount(count) : count}
      </span>
      {label && <span className="text-xs hidden sm:inline">{label}</span>}
    </div>
  );
}

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}
