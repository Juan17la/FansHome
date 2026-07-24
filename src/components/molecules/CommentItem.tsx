import { Reply, EyeOff, Trash2 } from "lucide-react";
import { Avatar } from "@/components/atoms";
import type { Comment } from "@/types";

interface CommentItemProps {
  comment: Comment;
  isAuthor?: boolean;
  onReply?: () => void;
  onHide?: () => void;
  onDelete?: () => void;
}

export function CommentItem({
  comment,
  isAuthor = false,
  onReply,
  onHide,
  onDelete,
}: CommentItemProps) {
  return (
    <div
      className={`p-4 rounded-xl transition-colors
        ${comment.isAuthorReply ? "ml-8 border-l-2 border-primary/30 bg-primary/5" : "bg-surface"}`}
    >
      <div className="flex items-start gap-3">
        <Avatar
          src={comment.author.avatar}
          alt={comment.author.nickname}
          size="sm"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">
              {comment.author.nickname}
            </span>
            {comment.isAuthorReply && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary">
                Author's Response
              </span>
            )}
            {comment.rating && (
              <span className="text-xs text-warning">
                {"★".repeat(comment.rating)}
                {"☆".repeat(5 - comment.rating)}
              </span>
            )}
            <span className="text-xs text-text-muted ml-auto">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1 whitespace-pre-wrap">
            {comment.content}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {!comment.isAuthorReply && (
              <button
                onClick={onReply}
                className="flex items-center gap-1 text-xs text-text-muted hover:text-primary transition-colors"
              >
                <Reply size={12} /> Reply
              </button>
            )}
            {isAuthor && !comment.isAuthorReply && (
              <>
                <button
                  onClick={onHide}
                  className="flex items-center gap-1 text-xs text-text-muted hover:text-warning transition-colors"
                >
                  <EyeOff size={12} /> Hide
                </button>
                <button
                  onClick={onDelete}
                  className="flex items-center gap-1 text-xs text-text-muted hover:text-error transition-colors"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
