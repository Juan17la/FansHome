import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/atoms";
import { mockStories } from "@/lib/mock-data";

export function StoryReaderPage() {
  const [mode, setMode] = useState<"scroll" | "paged">("scroll");
  const [fontSize, setFontSize] = useState(18);
  const [showToolbar] = useState(true);
  const story = mockStories[0];

  const sampleContent = `
    <h2 class="text-2xl font-bold text-text-primary mb-4">Chapter 1: The Beginning of Everything</h2>
    <p class="text-text-secondary leading-relaxed mb-4">
      The wind howled through the ancient trees as Maya pressed herself against the cold stone wall. She could hear them — the sentries — moving through the darkness with their flickering torches.
    </p>
    <p class="text-text-secondary leading-relaxed mb-4">
      "She can't have gone far," one of them called out. "Check the eastern gate."
    </p>
    <p class="text-text-secondary leading-relaxed mb-4">
      Maya held her breath, counting the seconds between each heartbeat. This was it. After months of planning, tonight was the night she would escape the Shadow Realm and find the Starforged Sword.
    </p>
    <p class="text-text-secondary leading-relaxed mb-4">
      The legends said it was the only weapon capable of defeating the Dark Lord Voranthus. But legends also said that the sword could only be wielded by someone of pure heart — and Maya wasn't sure she qualified.
    </p>
    <p class="text-text-secondary leading-relaxed mb-4">
      She waited until the footsteps faded, then slipped from her hiding place. The moonlight filtered through the canopy above, painting silver patterns on the forest floor. Somewhere in the distance, a wolf howled — a lonely, mournful sound that echoed her own feelings.
    </p>
    <p class="text-text-secondary leading-relaxed">
      This was either the bravest thing she'd ever done, or the last.
    </p>
  `;

  return (
    <div className="min-h-screen bg-background">
      {/* Reader Toolbar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-lg border-b border-border transition-transform duration-300 ${
          showToolbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to={`/story/${story.id}`}
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <p className="text-sm font-medium text-text-primary truncate max-w-[200px] sm:max-w-none">
                {story.title}
              </p>
              <p className="text-xs text-text-muted">
                Chapter 1 of {story.stats.chapters}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={mode === "scroll" ? "primary" : "ghost"}
              size="sm"
              onClick={() => setMode("scroll")}
            >
              Scroll
            </Button>
            <Button
              variant={mode === "paged" ? "primary" : "ghost"}
              size="sm"
              onClick={() => setMode("paged")}
            >
              Paged
            </Button>
            <div className="w-px h-6 bg-border mx-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFontSize((s) => Math.max(14, s - 2))}
            >
              A-
            </Button>
            <span className="text-xs text-text-muted w-8 text-center">
              {fontSize}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFontSize((s) => Math.min(24, s + 2))}
            >
              A+
            </Button>
            <div className="w-px h-6 bg-border mx-1" />
            <Button variant="ghost" size="sm">
              <Settings size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="pt-20 pb-16 px-4 sm:px-8"
        style={{ fontSize: `${fontSize}px` }}
      >
        <div
          className="max-w-2xl mx-auto prose prose-invert"
          dangerouslySetInnerHTML={{ __html: sampleContent }}
        />
      </div>

      {/* Navigation Footer (Paged Mode) */}
      {mode === "paged" && (
        <div className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-lg border-t border-border py-3">
          <div className="max-w-2xl mx-auto px-4 flex items-center justify-between">
            <Button variant="ghost" size="sm" icon={<ChevronLeft size={16} />}>
              Previous
            </Button>
            <span className="text-sm text-text-muted">Page 1 of 5</span>
            <Button variant="ghost" size="sm">
              Next <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
