import { Bookmark, Heart } from "lucide-react";
import { Badge } from "@/components/atoms";
import type { Story } from "@/types";

interface BookCardProps {
  book: Story;
  variant?: "default" | "compact" | "horizontal" | "reading";
  onClick?: () => void;
  onSave?: () => void;
  onFavorite?: () => void;
}

export function BookCard({
  book,
  variant = "default",
  onClick,
  onSave,
  onFavorite,
}: BookCardProps) {
  if (variant === "horizontal") {
    return (
      <div
        onClick={onClick}
        className="flex gap-4 p-3 rounded-card bg-surface hover:bg-surface-hover transition-all duration-150 cursor-pointer group"
      >
        <img
          src={book.cover}
          alt={book.title}
          className="w-20 h-28 object-cover rounded-lg shrink-0"
        />
        <div className="flex flex-col min-w-0 flex-1">
          <h3 className="font-semibold text-text-primary truncate group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-text-muted mt-0.5">@{book.author.nickname}</p>
          <p className="text-sm text-text-secondary mt-1 line-clamp-2">
            {book.description}
          </p>
          <div className="flex items-center gap-3 mt-auto pt-2">
            <span className="text-xs text-text-muted flex items-center gap-1">
              <Bookmark size={12} /> {formatCount(book.stats.saves)}
            </span>
            <span className="text-xs text-text-muted flex items-center gap-1">
              <Heart size={12} /> {formatCount(book.stats.favorites)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        onClick={onClick}
        className="relative aspect-[2/3] rounded-card overflow-hidden cursor-pointer group"
      >
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <p className="text-sm font-medium text-white truncate">{book.title}</p>
        </div>
        {book.status === "completed" && (
          <div className="absolute top-2 right-2">
            <Badge variant="success">Completed</Badge>
          </div>
        )}
      </div>
    );
  }

  if (variant === "reading") {
    const progress = book.lastReadChapter && book.totalChapters
      ? (book.lastReadChapter / book.totalChapters) * 100
      : 0;

    return (
      <div
        onClick={onClick}
        className="rounded-card bg-surface border border-border overflow-hidden cursor-pointer group hover:shadow-card transition-all duration-150"
      >
        <div className="relative aspect-[2/3]">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-3">
          <h3 className="font-medium text-text-primary truncate text-sm">
            {book.title}
          </h3>
          <div className="mt-2 h-1.5 bg-surface-hover rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-text-muted mt-1">
            Chapter {book.lastReadChapter} of {book.totalChapters}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="rounded-card bg-surface border border-border overflow-hidden cursor-pointer group hover:shadow-card hover:scale-[1.02] transition-all duration-150"
    >
      <div className="relative aspect-[2/3]">
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover"
        />
        {book.mature && (
          <div className="absolute top-2 left-2">
            <Badge variant="accent">Mature</Badge>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant={book.status === "completed" ? "success" : book.status === "hiatus" ? "warning" : "primary"}>
            {book.status}
          </Badge>
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); onSave?.(); }}
            className="p-2 bg-surface-elevated/80 rounded-full hover:bg-surface-elevated transition-colors"
            aria-label="Save"
          >
            <Bookmark size={18} className="text-text-primary" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onFavorite?.(); }}
            className="p-2 bg-surface-elevated/80 rounded-full hover:bg-surface-elevated transition-colors"
            aria-label="Favorite"
          >
            <Heart size={18} className="text-accent" />
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-text-primary truncate text-sm group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <p className="text-xs text-text-muted mt-0.5">@{book.author.nickname}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {book.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-[10px]">
              {tag}
            </Badge>
          ))}
          {book.tags.length > 3 && (
            <Badge variant="outline" className="text-[10px]">
              +{book.tags.length - 3}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 mt-2 pt-2 border-t border-border">
          <span className="text-xs text-text-muted flex items-center gap-1">
            <Bookmark size={10} /> {formatCount(book.stats.saves)}
          </span>
          <span className="text-xs text-text-muted flex items-center gap-1">
            <Heart size={10} /> {formatCount(book.stats.favorites)}
          </span>
          {book.rating && (
            <span className="text-xs text-warning ml-auto">
              ★ {book.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}
