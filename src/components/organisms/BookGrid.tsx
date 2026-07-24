import { BookCard } from "@/components/molecules";
import { Skeleton } from "@/components/atoms";
import { EmptyState } from "@/components/molecules";
import type { Story } from "@/types";

interface BookGridProps {
  books: Story[];
  columns?: number;
  loading?: boolean;
  emptyMessage?: string;
  onBookClick?: (book: Story) => void;
}

export function BookGrid({
  books,
  loading = false,
  emptyMessage = "No stories found",
  onBookClick,
}: BookGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-[2/3] w-full rounded-card" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return <EmptyState title={emptyMessage} />;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onClick={() => onBookClick?.(book)}
        />
      ))}
    </div>
  );
}
