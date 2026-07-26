import { useState } from "react";
import {
  SlidersHorizontal,
} from "lucide-react";
import { SearchBar } from "@/components/molecules";
import { Badge, Button } from "@/components/atoms";
import { BookGrid } from "@/components/organisms";
import { mockStories, mockTags } from "@/lib/mock-data";

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Hero */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Explore Stories
        </h1>
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search stories, authors, or tags..."
          className="max-w-2xl mx-auto"
          suggestions={["fantasy", "romance", "sci-fi", "mystery"]}
        />
      </div>

      {/* Trending Tags */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {mockTags.slice(0, 8).map((tag) => (
          <Badge
            key={tag.id}
            variant="outline"
            className="cursor-pointer hover:bg-primary/10 hover:border-primary/30 transition-colors"
          >
            {tag.name}
          </Badge>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-6 sticky top-16 z-40 bg-background py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            icon={<SlidersHorizontal size={16} />}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filters
          </Button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-1.5 text-sm text-text-secondary focus:outline-none focus:border-primary"
          >
            <option value="relevance">Relevance</option>
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="favorited">Most Favorited</option>
          </select>
        </div>
        <span className="text-sm text-text-muted">
          {mockStories.length} stories found
        </span>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mb-6 p-4 bg-surface rounded-card border border-border">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface-elevated border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="all">All Categories</option>
                <option value="fantasy">Fantasy</option>
                <option value="romance">Romance</option>
                <option value="scifi">Sci-Fi</option>
                <option value="mystery">Mystery</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-surface-elevated border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="all">All Status</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="hiatus">Hiatus</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Length
              </label>
              <select className="w-full bg-surface-elevated border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary">
                <option value="all">All Lengths</option>
                <option value="short">Short (1-10 chapters)</option>
                <option value="medium">Medium (11-30 chapters)</option>
                <option value="long">Long (31+ chapters)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results Grid */}
      <BookGrid books={mockStories} />

      {/* Load More */}
      <div className="mt-8 text-center">
        <Button variant="secondary">Load More Stories</Button>
      </div>
    </div>
  );
}
