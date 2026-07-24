import { useState } from "react";

interface AvatarProps {
  src?: string;
  alt: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  fallback?: string;
  className?: string;
}

const sizeClasses: Record<string, string> = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-sm",
  md: "w-10 h-10 text-base",
  lg: "w-16 h-16 text-lg",
  xl: "w-24 h-24 text-2xl",
};

export function Avatar({
  src,
  alt,
  size = "md",
  fallback,
  className = "",
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const initials = fallback || alt.slice(0, 2).toUpperCase();

  if (!src || imgError) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full bg-primary/20 text-primary font-semibold ${sizeClasses[size]} ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setImgError(true)}
      className={`inline-block rounded-full object-cover ${sizeClasses[size]} ${className}`}
    />
  );
}
