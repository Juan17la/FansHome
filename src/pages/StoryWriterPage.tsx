import { useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link,
  Minus,
  Undo,
  Redo,
} from "lucide-react";
import { Button } from "@/components/atoms";

export function StoryWriterPage() {
  const [chapterTitle, setChapterTitle] = useState("The Beginning of Everything");
  const [content, setContent] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "unsaved">("saved");

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setWordCount(e.target.value.trim().split(/\s+/).filter(Boolean).length);
    setSaveStatus("unsaved");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 bg-surface border-b border-border px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Bold size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Italic size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Underline size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Strikethrough size={18} />
            </button>
            <div className="w-px h-6 bg-border mx-1" />
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <AlignLeft size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <AlignCenter size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <AlignRight size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <AlignJustify size={18} />
            </button>
            <div className="w-px h-6 bg-border mx-1" />
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Link size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Minus size={18} />
            </button>
            <div className="w-px h-6 bg-border mx-1" />
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Undo size={18} />
            </button>
            <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Redo size={18} />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-text-muted">
              {wordCount.toLocaleString()} words
            </span>
            <span className="text-xs text-text-muted">
              {saveStatus === "saved"
                ? "Saved"
                : saveStatus === "saving"
                  ? "Saving..."
                  : "Unsaved changes"}
            </span>
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full">
        <input
          type="text"
          value={chapterTitle}
          onChange={(e) => setChapterTitle(e.target.value)}
          placeholder="Chapter Title"
          className="w-full text-3xl font-bold text-text-primary bg-transparent border-none focus:outline-none mb-8 placeholder:text-text-muted"
        />
        <textarea
          value={content}
          onChange={handleContentChange}
          placeholder="Start writing your story..."
          className="w-full min-h-[60vh] text-text-secondary bg-transparent border-none focus:outline-none resize-none leading-relaxed placeholder:text-text-muted"
        />
      </div>

      {/* Footer Actions */}
      <div className="border-t border-border bg-surface px-4 py-3">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          <div className="flex items-center gap-2">
            <Button size="sm">Save Draft</Button>
            <Button size="sm">Publish Chapter</Button>
          </div>
          <Button variant="ghost" size="sm">
            Publish Options
          </Button>
        </div>
      </div>
    </div>
  );
}
