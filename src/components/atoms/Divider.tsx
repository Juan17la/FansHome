interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Divider({
  orientation = "horizontal",
  className = "",
}: DividerProps) {
  return (
    <div
      className={`bg-border ${orientation === "horizontal" ? "h-px w-full" : "w-px h-full"} ${className}`}
    />
  );
}
