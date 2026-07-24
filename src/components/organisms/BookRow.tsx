import { ChevronRight } from "lucide-react";
import { BookCard } from "@/components/molecules";
import type { Story } from "@/types";

interface BookRowProps {
  title: string;
  books: Story[];
  seeAllLink?: string;
  onBookClick?: (book: Story) => void;
}

export function BookRow({ title, books, seeAllLink, onBookClick }: BookRowProps) {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-text-primary">{title}</h2>
        {seeAllLink && (
          <a
            href={seeAllLink}
            className="flex items-center gap-1 text-sm text-primary hover:text-primary-hover transition-colors"
          >
            See all <ChevronRight size={16} />
          </a>
        )}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
        {books.map((book) => (
          <div key={book.id} className="shrink-0 w-44">
            <BookCard
              book={book}
              variant="compact"
              onClick={() => onBookClick?.(book)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
