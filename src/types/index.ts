export interface User {
  id: string;
  nickname: string;
  email: string;
  avatar: string;
  bio?: string;
  memberSince: string;
  isFollowing?: boolean;
  stats: UserStats;
}

export interface UserStats {
  storiesWritten: number;
  totalReads: number;
  followers: number;
  following: number;
}

export interface Story {
  id: string;
  title: string;
  description: string;
  cover: string;
  author: {
    id: string;
    nickname: string;
    avatar: string;
  };
  tags: string[];
  category: string;
  stats: StoryStats;
  rating?: number;
  status: "ongoing" | "completed" | "hiatus";
  mature: boolean;
  allowComments: boolean;
  createdAt: string;
  updatedAt: string;
  lastReadChapter?: number;
  totalChapters?: number;
}

export interface StoryStats {
  saves: number;
  favorites: number;
  chapters: number;
  views: number;
}

export interface Chapter {
  id: string;
  storyId: string;
  number: number;
  title: string;
  content?: string;
  wordCount: number;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  storyId: string;
  author: {
    id: string;
    nickname: string;
    avatar: string;
  };
  content: string;
  rating?: number;
  createdAt: string;
  isAuthorReply: boolean;
  parentId?: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
  };
}

export interface Tag {
  id: string;
  name: string;
  count: number;
}

export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}
