import { Link } from "react-router-dom";
import {
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import type { Chapter } from "@/types";

interface SidebarProps {
  storyTitle: string;
  chapters: Chapter[];
  activeChapterId?: string;
  collapsed?: boolean;
  onToggle?: () => void;
  onChapterSelect?: (chapterId: string) => void;
  onAddChapter?: () => void;
}

export function Sidebar({
  storyTitle,
  chapters,
  activeChapterId,
  collapsed = false,
  onToggle,
  onChapterSelect,
  onAddChapter,
}: SidebarProps) {
  return (
    <aside
      className={`h-full bg-surface border-r border-border flex flex-col transition-all duration-200 ${
        collapsed ? "w-16" : "w-72"
      }`}
    >
      {/* Header */}
      <div className="p-3 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-text-primary truncate">
              {storyTitle}
            </p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Chapters */}
      <div className="flex-1 overflow-y-auto p-2">
        {!collapsed && (
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
              Chapters
            </span>
            <button
              onClick={onAddChapter}
              className="p-1 rounded text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="Add chapter"
            >
              <Plus size={16} />
            </button>
          </div>
        )}
        <div className="space-y-1">
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              onClick={() => onChapterSelect?.(chapter.id)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left transition-colors ${
                activeChapterId === chapter.id
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
              } ${collapsed ? "justify-center" : ""}`}
              title={collapsed ? chapter.title : undefined}
            >
              <span className="shrink-0 text-xs font-mono">
                {chapter.number}
              </span>
              {!collapsed && (
                <span className="truncate text-sm">{chapter.title}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      {!collapsed && (
        <div className="p-3 border-t border-border space-y-1">
          <Link
            to={`/story/${chapters[0]?.storyId}`}
            className="flex items-center gap-2 px-2 py-1.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg transition-colors"
          >
            <BookOpen size={16} /> Preview
          </Link>
          <Link
            to={`/story/${chapters[0]?.storyId}/settings`}
            className="flex items-center gap-2 px-2 py-1.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg transition-colors"
          >
            <Settings size={16} /> Story Settings
          </Link>
        </div>
      )}
    </aside>
  );
}
