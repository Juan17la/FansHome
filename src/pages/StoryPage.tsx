import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Heart,
  Share2,
  Star,
  BookOpen,
  Eye,
} from "lucide-react";
import { Avatar, Button } from "@/components/atoms";
import { TagList } from "@/components/molecules";
import { CommentSection } from "@/components/organisms";
import { ChapterItem } from "@/components/molecules";
import { mockStories, mockChapters, mockComments } from "@/lib/mock-data";

export function StoryPage() {
  const [activeTab, setActiveTab] = useState<"chapters" | "reviews">("chapters");
  const story = mockStories[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Story Header */}
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <img
          src={story.cover}
          alt={story.title}
          className="w-full md:w-[300px] aspect-[2/3] object-cover rounded-card shadow-card"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-text-primary mb-3">
            {story.title}
          </h1>

          {/* Author Row */}
          <div className="flex items-center gap-3 mb-4">
            <Link to={`/u/${story.author.nickname}`}>
              <Avatar src={story.author.avatar} alt={story.author.nickname} size="sm" />
            </Link>
            <Link
              to={`/u/${story.author.nickname}`}
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
            >
              @{story.author.nickname}
            </Link>
            <Button variant="secondary" size="sm">
              Follow
            </Button>
          </div>

          <p className="text-text-secondary mb-4">{story.description}</p>

          <TagList tags={story.tags} maxVisible={5} />

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            {story.rating && (
              <span className="flex items-center gap-1 text-sm text-warning">
                <Star size={16} /> {story.rating.toFixed(1)}
              </span>
            )}
            <span className="flex items-center gap-1 text-sm text-text-muted">
              <Bookmark size={16} /> {story.stats.saves.toLocaleString()} saves
            </span>
            <span className="flex items-center gap-1 text-sm text-text-muted">
              <Heart size={16} /> {story.stats.favorites.toLocaleString()} favorites
            </span>
            <span className="flex items-center gap-1 text-sm text-text-muted">
              <Eye size={16} /> {story.stats.views.toLocaleString()} views
            </span>
            <span className="flex items-center gap-1 text-sm text-text-muted">
              <BookOpen size={16} /> {story.stats.chapters} chapters
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-6">
            <Link to={`/read/${story.id}`}>
              <Button size="lg" icon={<BookOpen size={20} />}>
                Read Now
              </Button>
            </Link>
            <Button variant="secondary" size="lg" icon={<Bookmark size={20} />}>
              Add to Library
            </Button>
            <Button variant="ghost" size="lg" icon={<Share2 size={20} />}>
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        <button
          onClick={() => setActiveTab("chapters")}
          className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "chapters"
              ? "border-primary text-primary"
              : "border-transparent text-text-muted hover:text-text-secondary"
          }`}
        >
          Chapters ({story.stats.chapters})
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "reviews"
              ? "border-primary text-primary"
              : "border-transparent text-text-muted hover:text-text-secondary"
          }`}
        >
          Reviews ({mockComments.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "chapters" ? (
        <div className="space-y-2">
          <Button variant="secondary" className="mb-4" icon={<BookOpen size={16} />}>
            Read from Beginning
          </Button>
          {mockChapters.map((chapter) => (
            <ChapterItem key={chapter.id} chapter={chapter} />
          ))}
        </div>
      ) : (
        <CommentSection
          storyId={story.id}
          comments={mockComments}
          isAuthor={false}
        />
      )}
    </div>
  );
}
