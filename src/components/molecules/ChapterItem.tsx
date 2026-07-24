import { Check, BookOpen } from "lucide-react";
import type { Chapter } from "@/types";

interface ChapterItemProps {
  chapter: Chapter;
  isSelected?: boolean;
  onSelect?: () => void;
  onRead?: () => void;
}

export function ChapterItem({
  chapter,
  isSelected = false,
  onSelect,
  onRead,
}: ChapterItemProps) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer
        ${isSelected ? "bg-primary/10 border border-primary/30" : "hover:bg-surface-hover border border-transparent"}`}
      onClick={onSelect}
    >
      <button
        className={`shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
          ${isSelected ? "bg-primary border-primary" : "border-border hover:border-primary/50"}`}
        aria-label={`Select chapter ${chapter.number}`}
      >
        {isSelected && <Check size={12} className="text-white" />}
      </button>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-primary truncate">
          Chapter {chapter.number}: {chapter.title}
        </p>
        <p className="text-xs text-text-muted mt-0.5">
          {chapter.wordCount.toLocaleString()} words · {chapter.status}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRead?.();
        }}
        className="shrink-0 p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
        aria-label={`Read chapter ${chapter.number}`}
      >
        <BookOpen size={16} />
      </button>
    </div>
  );
}
