import type { Story, Chapter, Comment, User, Tag } from "@/types";

export const mockUser: User = {
  id: "user-1",
  nickname: "StoryWeaver",
  email: "storyweaver@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=StoryWeaver",
  bio: "Passionate storyteller crafting worlds one chapter at a time.",
  memberSince: "2024-01-15",
  stats: {
    storiesWritten: 12,
    totalReads: 45230,
    followers: 1240,
    following: 89,
  },
};

export const mockStories: Story[] = [
  {
    id: "story-1",
    title: "The Last Starfighter",
    description:
      "In a galaxy where magic and technology coexist, one young recruit discovers that the greatest weapon is not a sword or a spell, but the courage to stand alone against impossible odds.",
    cover: "https://picsum.photos/seed/story1/600/900",
    author: {
      id: "user-1",
      nickname: "StoryWeaver",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=StoryWeaver",
    },
    tags: ["fantasy", "sci-fi", "adventure", "romance"],
    category: "Fantasy",
    stats: { saves: 1240, favorites: 856, chapters: 24, views: 12500 },
    rating: 4.8,
    status: "ongoing",
    mature: false,
    allowComments: true,
    createdAt: "2024-06-15",
    updatedAt: "2025-01-10",
  },
  {
    id: "story-2",
    title: "Whispers of the Heart",
    description:
      "A touching romance about two souls who find each other through handwritten letters lost in the mail.",
    cover: "https://picsum.photos/seed/story2/600/900",
    author: {
      id: "user-2",
      nickname: "RomanceQueen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RomanceQueen",
    },
    tags: ["romance", "contemporary", "sweet"],
    category: "Romance",
    stats: { saves: 980, favorites: 654, chapters: 18, views: 8900 },
    rating: 4.6,
    status: "completed",
    mature: false,
    allowComments: true,
    createdAt: "2024-03-20",
    updatedAt: "2024-12-05",
  },
  {
    id: "story-3",
    title: "Shadow Walker Chronicles",
    description:
      "When darkness falls and shadows come alive, only those who walk between worlds can save humanity from the coming storm.",
    cover: "https://picsum.photos/seed/story3/600/900",
    author: {
      id: "user-3",
      nickname: "DarkTales",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DarkTales",
    },
    tags: ["dark-fantasy", "mystery", "supernatural"],
    category: "Fantasy",
    stats: { saves: 756, favorites: 432, chapters: 32, views: 15600 },
    rating: 4.9,
    status: "ongoing",
    mature: true,
    allowComments: true,
    createdAt: "2024-01-10",
    updatedAt: "2025-01-12",
  },
  {
    id: "story-4",
    title: "Coffee and Code",
    description:
      "A lighthearted story about a barista by day and a coder by night who accidentally creates an AI that falls in love.",
    cover: "https://picsum.photos/seed/story4/600/900",
    author: {
      id: "user-4",
      nickname: "TechWriter",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TechWriter",
    },
    tags: ["romance", "humor", "scifi"],
    category: "Romance",
    stats: { saves: 543, favorites: 321, chapters: 12, views: 4500 },
    rating: 4.4,
    status: "ongoing",
    mature: false,
    allowComments: true,
    createdAt: "2024-09-01",
    updatedAt: "2025-01-08",
  },
  {
    id: "story-5",
    title: "The Dragon's Apprentice",
    description:
      "An orphan girl discovers she has the rare ability to communicate with dragons, and becomes the last hope for peace between humans and dragonkind.",
    cover: "https://picsum.photos/seed/story5/600/900",
    author: {
      id: "user-5",
      nickname: "DragonLover",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DragonLover",
    },
    tags: ["fantasy", "dragons", "adventure", "coming-of-age"],
    category: "Fantasy",
    stats: { saves: 2100, favorites: 1560, chapters: 45, views: 28000 },
    rating: 4.9,
    status: "completed",
    mature: false,
    allowComments: true,
    createdAt: "2023-06-15",
    updatedAt: "2024-08-20",
  },
];

export const mockChapters: Chapter[] = [
  {
    id: "ch-1",
    storyId: "story-1",
    number: 1,
    title: "The Beginning of Everything",
    wordCount: 3200,
    status: "published",
    createdAt: "2024-06-15",
    updatedAt: "2024-06-15",
  },
  {
    id: "ch-2",
    storyId: "story-1",
    number: 2,
    title: "A Stranger in Town",
    wordCount: 2800,
    status: "published",
    createdAt: "2024-06-22",
    updatedAt: "2024-06-22",
  },
  {
    id: "ch-3",
    storyId: "story-1",
    number: 3,
    title: "The Challenge",
    wordCount: 3500,
    status: "published",
    createdAt: "2024-06-29",
    updatedAt: "2024-06-29",
  },
];

export const mockComments: Comment[] = [
  {
    id: "comment-1",
    storyId: "story-1",
    author: {
      id: "user-2",
      nickname: "Bookworm99",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bookworm99",
    },
    content:
      "Absolutely love this story! The world-building is incredible and I can't wait to see where the characters go next.",
    rating: 5,
    createdAt: "2025-01-08",
    isAuthorReply: false,
  },
  {
    id: "comment-2",
    storyId: "story-1",
    author: {
      id: "user-1",
      nickname: "StoryWeaver",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=StoryWeaver",
    },
    content:
      "Thank you so much! Your words mean a lot. The next chapter will reveal some exciting secrets...",
    createdAt: "2025-01-09",
    isAuthorReply: true,
    parentId: "comment-1",
  },
];

export const mockTags: Tag[] = [
  { id: "tag-1", name: "fantasy", count: 1250 },
  { id: "tag-2", name: "romance", count: 980 },
  { id: "tag-3", name: "adventure", count: 870 },
  { id: "tag-4", name: "sci-fi", count: 650 },
  { id: "tag-5", name: "mystery", count: 540 },
  { id: "tag-6", name: "humor", count: 430 },
  { id: "tag-7", name: "dark-fantasy", count: 320 },
  { id: "tag-8", name: "supernatural", count: 280 },
  { id: "tag-9", name: "coming-of-age", count: 250 },
  { id: "tag-10", name: "dragons", count: 180 },
];
