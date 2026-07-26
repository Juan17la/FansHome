import {
  BookOpen,
  Upload,
  Tags,
  BarChart3,
  Palette,
  PenTool,
} from "lucide-react";
import { Button, Badge } from "@/components/atoms";
import { BookCard } from "@/components/molecules";
import { mockStories, mockTags } from "@/lib/mock-data";
import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" className="mb-6">
              Welcome to FansHome
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary text-balance">
              Where Stories{" "}
              <span className="text-primary">Come Alive</span>
            </h1>
            <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto text-balance">
              Discover thousands of fanfiction stories, connect with writers, and
              share your own tales with a passionate community of readers.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/explore">
                <Button size="lg" icon={<BookOpen size={20} />}>
                  Start Reading
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="secondary" size="lg" icon={<PenTool size={20} />}>
                  Start Writing
                </Button>
              </Link>
            </div>
          </div>

          {/* Floating Book Cards */}
          <div className="mt-16 relative h-64 sm:h-80 hidden md:block">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-44 animate-[float_6s_ease-in-out_infinite]">
              <BookCard book={mockStories[0]} variant="compact" />
            </div>
            <div className="absolute left-1/2 -translate-x-[120%] top-8 w-40 animate-[float_5s_ease-in-out_infinite_0.5s]">
              <BookCard book={mockStories[1]} variant="compact" />
            </div>
            <div className="absolute left-1/2 translate-x-[20%] top-8 w-40 animate-[float_7s_ease-in-out_infinite_1s]">
              <BookCard book={mockStories[2]} variant="compact" />
            </div>
            <div className="absolute left-1/2 -translate-x-[80%] top-16 w-36 animate-[float_6s_ease-in-out_infinite_1.5s]">
              <BookCard book={mockStories[3]} variant="compact" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">
              Everything You Need
            </h2>
            <p className="mt-2 text-text-secondary">
              Powerful tools for writers and an immersive experience for readers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-card bg-surface border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">
              How It Works
            </h2>
            <p className="mt-2 text-text-secondary">
              Three simple steps to start your storytelling journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tag Showcase */}
      <section className="py-16 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-text-primary">
              Explore by Tags
            </h2>
            <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
              Stories are organized by tags and categories. Readers can filter by
              genre, rating, length, and more. Writers can add up to 10 tags per
              story.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {mockTags.map((tag) => (
              <Link key={tag.id} to={`/search?tag=${tag.name}`}>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary/30 transition-colors">
                  {tag.name} ({tag.count})
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <BookOpen className="text-primary" size={24} />
              <span className="font-bold text-text-primary">FansHome</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                About
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Contact
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-text-muted">
                Stay updated with our newsletter
              </span>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-surface-elevated border border-border rounded-l-lg px-3 py-1.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary"
                />
                <Button size="sm" className="rounded-l-none">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-text-muted">
            © 2025 FansHome. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: Upload,
    title: "Easy Upload",
    description: "Drag & drop story creation with cover images and rich formatting.",
  },
  {
    icon: Tags,
    title: "Smart Tags",
    description: "Auto-suggest categories and custom tags to help readers find your stories.",
  },
  {
    icon: BarChart3,
    title: "Rich Stats",
    description: "Track reads, saves, favorites, reviews, and reader engagement.",
  },
  {
    icon: Palette,
    title: "Full Customization",
    description: "Profile themes and reading preferences to make it truly yours.",
  },
];

const steps = [
  {
    title: "Create Your Story",
    description: "Add a cover, description, tags, and category to set up your story page.",
  },
  {
    title: "Write Chapters",
    description: "Use our distraction-free editor with auto-save and formatting tools.",
  },
  {
    title: "Publish & Grow",
    description: "Share with the world and watch your community of readers grow.",
  },
];

const stats = [
  { value: "12.5k+", label: "Stories Published" },
  { value: "45k+", label: "Active Readers" },
  { value: "890k+", label: "Reviews Written" },
  { value: "2.1M+", label: "Hours Read" },
];
