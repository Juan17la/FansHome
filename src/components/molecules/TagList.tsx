import { useState } from "react";
import { Badge } from "@/components/atoms";

interface TagListProps {
  tags: string[];
  maxVisible?: number;
  onTagClick?: (tag: string) => void;
}

export function TagList({ tags, maxVisible = 3, onTagClick }: TagListProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? tags : tags.slice(0, maxVisible);
  const remaining = tags.length - maxVisible;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagClick?.(tag)}
          className="transition-transform hover:scale-105"
        >
          <Badge variant="outline">{tag}</Badge>
        </button>
      ))}
      {!expanded && remaining > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="text-xs text-primary hover:text-primary-hover transition-colors"
        >
          +{remaining} more
        </button>
      )}
      {expanded && tags.length > maxVisible && (
        <button
          onClick={() => setExpanded(false)}
          className="text-xs text-primary hover:text-primary-hover transition-colors"
        >
          Show less
        </button>
      )}
    </div>
  );
}
