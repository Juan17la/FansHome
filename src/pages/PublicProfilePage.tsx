import { useState } from "react";
import { Calendar, MoreHorizontal } from "lucide-react";
import { Avatar, Button } from "@/components/atoms";
import { BookGrid } from "@/components/organisms";
import { mockUser, mockStories } from "@/lib/mock-data";

export function PublicProfilePage() {
  const [activeTab, setActiveTab] = useState<"stories" | "series">("stories");
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <Avatar src={mockUser.avatar} alt={mockUser.nickname} size="xl" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-text-primary">
            {mockUser.nickname}
          </h1>
          <div className="flex items-center gap-2 text-sm text-text-muted mt-1">
            <Calendar size={14} />
            Member since{" "}
            {new Date(mockUser.memberSince).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </div>
          {mockUser.bio && (
            <p className="text-sm text-text-secondary mt-2">{mockUser.bio}</p>
          )}
          <div className="flex items-center gap-6 mt-3">
            <div className="text-center">
              <p className="text-lg font-bold text-text-primary">
                {mockUser.stats.storiesWritten}
              </p>
              <p className="text-xs text-text-muted">Stories</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-text-primary">
                {mockUser.stats.totalReads.toLocaleString()}
              </p>
              <p className="text-xs text-text-muted">Reads</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-text-primary">
                {mockUser.stats.followers.toLocaleString()}
              </p>
              <p className="text-xs text-text-muted">Followers</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={isFollowing ? "secondary" : "primary"}
            onClick={() => setIsFollowing(!isFollowing)}
          >
            {isFollowing ? "Following" : "Follow"}
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal size={18} />
          </Button>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        <button
          onClick={() => setActiveTab("stories")}
          className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "stories"
              ? "border-primary text-primary"
              : "border-transparent text-text-muted hover:text-text-secondary"
          }`}
        >
          Stories
        </button>
        <button
          onClick={() => setActiveTab("series")}
          className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeTab === "series"
              ? "border-primary text-primary"
              : "border-transparent text-text-muted hover:text-text-secondary"
          }`}
        >
          Series
        </button>
      </div>

      {/* Book Grid */}
      <BookGrid books={mockStories} />
    </div>
  );
}
