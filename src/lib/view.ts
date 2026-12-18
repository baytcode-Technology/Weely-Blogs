import { readingMinutes } from "@/lib/format";
import type {
  ArticleCard,
  Author,
  AuthorCard,
  Bundle,
  SearchResults,
  TopicCard,
} from "@/lib/types";

function articleFrom(bundle: Bundle, blogId: number): ArticleCard | null {
  const blog = bundle.blogs.find((item) => item.id === blogId);
  if (!blog) return null;
  const topic = bundle.topics.find((item) => item.id === blog.topic_id);
  const author = bundle.authors.find((item) => item.id === topic?.author_id);
  if (!topic || !author) return null;
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    category: blog.category_label,
    publishedAt: blog.published_at,
    readingMinutes: readingMinutes(blog.content),
    coverUrl: blog.cover_url,
    authorName: author.name,
    authorSlug: author.slug,
    authorRole: author.role,
    authorAvatar: author.avatar_url,
    topicTitle: topic.title,
    topicSlug: topic.slug,
  };
}

export function articleCards(bundle: Bundle) {
  return bundle.blogs
    .map((blog) => articleFrom(bundle, blog.id))
    .filter((item): item is ArticleCard => item !== null)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function authorCards(bundle: Bundle): AuthorCard[] {
  return [...bundle.authors]
    .sort((a, b) => a.id - b.id)
    .map((author) => ({
      ...author,
      topicCount: bundle.topics.filter((topic) => topic.author_id === author.id).length,
    }));
}

export function authorProfile(bundle: Bundle, slug: string) {
  const author = bundle.authors.find((item) => item.slug === slug);
  if (!author) return null;
  const topics: TopicCard[] = bundle.topics
    .filter((topic) => topic.author_id === author.id)
    .sort((a, b) => a.id - b.id)
    .map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      description: topic.description,
      articleCount: bundle.blogs.filter((blog) => blog.topic_id === topic.id).length,
      authorSlug: author.slug,
      authorName: author.name,
    }));
  return { author, topics };
}

export function topicDetail(bundle: Bundle, authorSlug: string, topicSlug: string) {
  const author = bundle.authors.find((item) => item.slug === authorSlug);
  if (!author) return null;
  const topic = bundle.topics.find(
    (item) => item.author_id === author.id && item.slug === topicSlug,
  );
  if (!topic) return null;
  const articles = articleCards(bundle).filter(
    (article) => article.authorSlug === author.slug && article.topicSlug === topic.slug,
  );
  return { author, topic, articles };
}

export function articleDetail(bundle: Bundle, slug: string) {
  const blog = bundle.blogs.find((item) => item.slug === slug);
  if (!blog) return null;
  const article = articleFrom(bundle, blog.id);
  if (!article) return null;
  const related = articleCards(bundle)
    .filter(
      (item) =>
        item.topicSlug === article.topicSlug &&
        item.authorSlug === article.authorSlug &&
        item.slug !== article.slug,
    )
    .slice(0, 2);
  return { article, content: blog.content, related };
}

function matches(value: string, query: string) {
  return value.toLowerCase().includes(query.toLowerCase());
}

export function searchBundle(bundle: Bundle, query: string): SearchResults {
  const q = query.trim();
  if (!q) return { authors: [], topics: [], articles: [] };
  const authors = authorCards(bundle).filter((author) => matches(author.name, q));
  const topics = bundle.topics.flatMap((topic) => {
    if (!matches(topic.title, q)) return [];
    const author = bundle.authors.find((item) => item.id === topic.author_id);
    if (!author) return [];
    const card: TopicCard = {
      slug: topic.slug,
      title: topic.title,
      description: topic.description,
      articleCount: bundle.blogs.filter((blog) => blog.topic_id === topic.id).length,
      authorSlug: author.slug,
      authorName: author.name,
    };
    return [card];
  });
  const articles = articleCards(bundle).filter((article) => matches(article.title, q));
  return { authors, topics, articles };
}

export function findAuthor(bundle: Bundle, slug: string): Author | null {
  return bundle.authors.find((author) => author.slug === slug) ?? null;
}
