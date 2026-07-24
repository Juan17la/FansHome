import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/atoms";
import { CommentItem } from "@/components/molecules";
import type { Comment } from "@/types";

interface CommentSectionProps {
  storyId: string;
  comments: Comment[];
  isAuthor?: boolean;
  onPostComment?: (content: string, rating?: number) => void;
}

export function CommentSection({
  comments,
  isAuthor = false,
  onPostComment,
}: CommentSectionProps) {
  const [newComment, setNewComment] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onPostComment?.(newComment, rating || undefined);
    setNewComment("");
    setRating(0);
  };

  const averageRating =
    comments.filter((c) => c.rating).reduce((sum, c) => sum + (c.rating || 0), 0) /
      comments.filter((c) => c.rating).length || 0;

  return (
    <section className="space-y-6">
      {/* Rating Summary */}
      {comments.some((c) => c.rating) && (
        <div className="flex items-center gap-4 p-4 bg-surface rounded-xl">
          <div className="text-center">
            <p className="text-3xl font-bold text-warning">
              {averageRating.toFixed(1)}
            </p>
            <div className="text-sm text-warning">
              {"★".repeat(Math.round(averageRating))}
              {"☆".repeat(5 - Math.round(averageRating))}
            </div>
            <p className="text-xs text-text-muted mt-1">
              {comments.filter((c) => c.rating).length} ratings
            </p>
          </div>
          <div className="flex-1 space-y-1">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = comments.filter((c) => c.rating === star).length;
              const total = comments.filter((c) => c.rating).length;
              const pct = total > 0 ? (count / total) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-text-muted">{star}</span>
                  <div className="flex-1 h-2 bg-surface-elevated rounded-full overflow-hidden">
                    <div
                      className="h-full bg-warning rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-text-muted text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Comment Input */}
      {isAuthor === false && (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-secondary">Your rating:</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-lg transition-colors ${
                    star <= rating ? "text-warning" : "text-text-muted"
                  }`}
                >
                  {star <= rating ? "★" : "☆"}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write your review..."
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none h-24"
          />
          <Button type="submit" size="sm" icon={<Send size={16} />}>
            Post Review
          </Button>
        </form>
      )}

      {/* Comments List */}
      <div className="space-y-3">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            isAuthor={isAuthor}
          />
        ))}
      </div>
    </section>
  );
}
