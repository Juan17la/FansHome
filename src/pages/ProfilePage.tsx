import { useState } from "react";
import { Calendar, Edit } from "lucide-react";
import { Avatar, Button } from "@/components/atoms";
import { BookGrid } from "@/components/organisms";
import { mockUser, mockStories } from "@/lib/mock-data";
import type { Theme } from "@/types";

const themes: Theme[] = [
  { id: "dark", name: "Dark", colors: { primary: "#8b5cf6", background: "#0d1117", surface: "#161b22", text: "#f0f6fc" } },
  { id: "light", name: "Light", colors: { primary: "#7c3aed", background: "#ffffff", surface: "#f8fafc", text: "#1e293b" } },
  { id: "ocean", name: "Ocean", colors: { primary: "#0ea5e9", background: "#0c1929", surface: "#162a40", text: "#e0f2fe" } },
  { id: "sunset", name: "Sunset", colors: { primary: "#f97316", background: "#1c1009", surface: "#2a1a0e", text: "#fef3c7" } },
  { id: "forest", name: "Forest", colors: { primary: "#22c55e", background: "#0a1a0f", surface: "#132a18", text: "#dcfce7" } },
];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"saved" | "favorites" | "history">("saved");
  const [showThemePicker, setShowThemePicker] = useState(false);

  const tabs = [
    { id: "saved" as const, label: "Saved Stories" },
    { id: "favorites" as const, label: "Favorites" },
    { id: "history" as const, label: "Reading History" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <div className="relative group">
          <Avatar src={mockUser.avatar} alt={mockUser.nickname} size="xl" />
          <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-xs text-white font-medium">Change Photo</span>
          </div>
        </div>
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
            <div className="text-center">
              <p className="text-lg font-bold text-text-primary">
                {mockUser.stats.following}
              </p>
              <p className="text-xs text-text-muted">Following</p>
            </div>
          </div>
        </div>
        <Button
          variant="secondary"
          icon={<Edit size={16} />}
          onClick={() => setShowThemePicker(!showThemePicker)}
        >
          Edit Profile
        </Button>
      </div>

      {/* Theme Picker */}
      {showThemePicker && (
        <div className="mb-8 p-4 bg-surface rounded-card border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">
            Profile Theme
          </h3>
          <div className="grid grid-cols-5 gap-3">
            {themes.map((theme) => (
              <button
                key={theme.id}
                className="p-3 rounded-xl border border-border hover:border-primary transition-colors text-center"
              >
                <div className="flex gap-1 justify-center mb-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.primary }}
                  />
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.background }}
                  />
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.surface }}
                  />
                </div>
                <p className="text-xs text-text-secondary">{theme.name}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-text-muted hover:text-text-secondary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      <BookGrid books={mockStories} />
    </div>
  );
}
