import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "primary" | "secondary" | "accent" | "outline" | "success" | "warning";
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<string, string> = {
  primary: "bg-primary/20 text-primary",
  secondary: "bg-surface-elevated text-text-secondary",
  accent: "bg-accent/20 text-accent",
  outline: "border border-border text-text-secondary",
  success: "bg-success/20 text-success",
  warning: "bg-warning/20 text-warning",
};

export function Badge({ variant = "secondary", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
