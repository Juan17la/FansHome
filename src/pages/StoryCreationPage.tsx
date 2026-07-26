import { useState } from "react";
import { X, Image } from "lucide-react";
import { Button, Input, Badge, Toggle } from "@/components/atoms";
import { FormField } from "@/components/molecules";

export function StoryCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [cover, setCover] = useState<string | null>(null);
  const [mature, setMature] = useState(false);
  const [allowComments, setAllowComments] = useState(true);

  const addTag = () => {
    if (tagInput.trim() && tags.length < 10 && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-text-primary mb-6">
        Create New Story
      </h1>

      <div className="space-y-6">
        {/* Cover Upload */}
        <FormField label="Cover Image" required>
          {cover ? (
            <div className="relative inline-block">
              <img
                src={cover}
                alt="Cover preview"
                className="w-48 h-72 object-cover rounded-card"
              />
              <button
                onClick={() => setCover(null)}
                className="absolute -top-2 -right-2 p-1 bg-error rounded-full text-white"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-border rounded-card p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Image className="mx-auto text-text-muted mb-3" size={32} />
              <p className="text-sm text-text-secondary">
                Drag & drop your cover image here
              </p>
              <p className="text-xs text-text-muted mt-1">
                Recommended: 600x900px (2:3 ratio)
              </p>
              <Button variant="secondary" size="sm" className="mt-4">
                Choose File
              </Button>
            </div>
          )}
        </FormField>

        {/* Story Details */}
        <FormField label="Story Title" required>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your story title"
            maxLength={100}
          />
          <p className="text-xs text-text-muted mt-1 text-right">
            {title.length}/100
          </p>
        </FormField>

        <FormField label="Description" required>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a brief description of your story..."
            className="w-full bg-surface border border-border rounded-input px-4 py-2.5 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none h-24"
            maxLength={500}
          />
          <p className="text-xs text-text-muted mt-1 text-right">
            {description.length}/500
          </p>
        </FormField>

        <FormField label="Category" required>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-surface border border-border rounded-input px-4 py-2.5 text-text-primary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select a category</option>
            <option value="fantasy">Fantasy</option>
            <option value="romance">Romance</option>
            <option value="scifi">Sci-Fi</option>
            <option value="mystery">Mystery</option>
            <option value="horror">Horror</option>
            <option value="humor">Humor</option>
            <option value="adventure">Adventure</option>
          </select>
        </FormField>

        <FormField label="Tags">
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="primary" className="gap-1">
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="ml-1 hover:text-white"
                >
                  <X size={12} />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
              placeholder="Type a tag and press Enter"
              disabled={tags.length >= 10}
            />
            <Button variant="secondary" onClick={addTag} disabled={tags.length >= 10}>
              Add
            </Button>
          </div>
          <p className="text-xs text-text-muted mt-1">
            {tags.length}/10 tags
          </p>
        </FormField>

        {/* Toggles */}
        <div className="space-y-3">
          <Toggle
            checked={mature}
            onChange={setMature}
            label="Mature Content"
          />
          <Toggle
            checked={allowComments}
            onChange={setAllowComments}
            label="Allow Comments"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4">
          <Button
            disabled={!title || !description || !category}
          >
            Create Story
          </Button>
          <Button variant="secondary">Save as Draft</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </div>
    </div>
  );
}
