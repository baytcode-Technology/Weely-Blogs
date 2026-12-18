export type Author = {
  id: number;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatar_url: string | null;
  created_at: string;
};

export type Topic = {
  id: number;
  author_id: number;
  title: string;
  slug: string;
  description: string;
  created_at: string;
};

export type Blog = {
  id: number;
  topic_id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url: string | null;
  category_label: string;
  published_at: string;
  created_at: string;
};

export type Settings = {
  id: number;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string | null;
  updated_at: string;
};

export type Bundle = {
  authors: Author[];
  topics: Topic[];
  blogs: Blog[];
  settings: Settings;
};

export type ArticleCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  coverUrl: string | null;
  authorName: string;
  authorSlug: string;
  authorRole: string;
  authorAvatar: string | null;
  topicTitle: string;
  topicSlug: string;
};

export type TopicCard = {
  slug: string;
  title: string;
  description: string;
  articleCount: number;
  authorSlug: string;
  authorName: string;
};

export type AuthorCard = Author & {
  topicCount: number;
};

export type SearchResults = {
  authors: AuthorCard[];
  topics: TopicCard[];
  articles: ArticleCard[];
};

export type ActionState = {
  ok: boolean;
  message: string;
  nonce: number;
};

export const initialActionState: ActionState = { ok: false, message: "", nonce: 0 };
