import { Sparkles, BookOpen } from "lucide-react";
import { BookRow } from "@/components/organisms";
import { mockStories, mockUser } from "@/lib/mock-data";

export function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Banner */}
      <div className="mb-8 p-4 bg-gradient-to-r from-primary/20 to-accent/10 rounded-card border border-primary/20">
        <div className="flex items-center gap-3">
          <Sparkles className="text-primary" size={24} />
          <div>
            <p className="text-text-primary font-medium">
              Good evening, {mockUser.nickname}!
            </p>
            <p className="text-sm text-text-secondary">
              Ready to continue your reading adventure?
            </p>
          </div>
        </div>
      </div>

      {/* Continue Reading */}
      <BookRow
        title="Continue Reading"
        books={mockStories.slice(0, 4).map((s) => ({
          ...s,
          lastReadChapter: Math.floor(Math.random() * s.stats.chapters) + 1,
          totalChapters: s.stats.chapters,
        }))}
      />

      {/* Your Favorites */}
      <BookRow title="Your Favorites" books={mockStories.slice(0, 5)} />

      {/* Recommended For You */}
      <BookRow title="Recommended For You" books={mockStories.slice(1, 6)} />

      {/* Trending Now */}
      <BookRow
        title="Trending Now"
        books={[...mockStories].reverse().slice(0, 5)}
      />

      {/* New Releases */}
      <BookRow
        title="New Releases"
        books={mockStories.slice(0, 4)}
      />

      {/* Categories You Follow */}
      <section className="py-4">
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Categories You Follow
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {["Fantasy", "Romance", "Sci-Fi", "Mystery"].map((category) => (
            <div
              key={category}
              className="relative h-32 rounded-card overflow-hidden cursor-pointer group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/20 group-hover:from-primary/50 group-hover:to-accent/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen
                    className="mx-auto text-white/80 mb-2"
                    size={24}
                  />
                  <p className="text-white font-medium">{category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
