import { cacheLife, cacheTag } from "next/cache";
import { cloneCatalog } from "@/lib/catalog";
import { readingMinutes } from "@/lib/format";
import { readLocal } from "@/lib/local-store";
import { hasPublicSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { ArticleCard, Author, Blog, Bundle, SearchResults, Topic, TopicCard } from "@/lib/types";
import { searchBundle } from "@/lib/view";

function emptyBundle(): Bundle {
  return {
    authors: [],
    topics: [],
    blogs: [],
    settings: cloneCatalog().settings,
  };
}

function fail(error: { message: string } | null) {
  if (!error) return;
  console.error(error.message);
  throw new Error("The library could not be read.");
}

function readFailed(error: unknown) {
  console.error(error instanceof Error ? error.message : "The library could not be read.");
}

async function fetchRemoteBundle(): Promise<Bundle> {
  const supabase = createPublicClient();
  const [authors, topics, blogs, settings] = await Promise.all([
    supabase.from("authors").select("*").order("id"),
    supabase.from("topics").select("*").order("id"),
    supabase.from("blogs").select("*").order("published_at", { ascending: false }),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
  ]);
  fail(authors.error);
  fail(topics.error);
  fail(blogs.error);
  fail(settings.error);
  return {
    authors: (authors.data ?? []) as Author[],
    topics: (topics.data ?? []) as Topic[],
    blogs: (blogs.data ?? []) as Blog[],
    settings: (settings.data as Bundle["settings"] | null) ?? emptyBundle().settings,
  };
}

export async function getBundle(): Promise<Bundle> {
  "use cache";
  cacheLife("minutes");
  cacheTag("authors", "topics", "blogs", "settings");
  if (hasPublicSupabase()) {
    try {
      return await fetchRemoteBundle();
    } catch (error) {
      readFailed(error);
      return emptyBundle();
    }
  }
  if (process.env.NODE_ENV === "development") return readLocal();
  return emptyBundle();
}

function one<T>(value: T | T[] | null | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

async function searchRemote(query: string): Promise<SearchResults> {
  const pattern = `%${query.replace(/[%_\\]/g, "")}%`;
  const supabase = createPublicClient();
  const [authorsRes, topicsRes, blogsRes] = await Promise.all([
    supabase
      .from("authors")
      .select("id, name, slug, role, bio, avatar_url, created_at")
      .ilike("name", pattern)
      .order("id"),
    supabase
      .from("topics")
      .select("id, title, slug, description, authors(name, slug), blogs(id)")
      .ilike("title", pattern),
    supabase
      .from("blogs")
      .select(
        "title, slug, excerpt, content, cover_url, category_label, published_at, topics(title, slug, authors(name, slug, role, avatar_url))",
      )
      .ilike("title", pattern)
      .order("published_at", { ascending: false }),
  ]);
  fail(authorsRes.error);
  fail(topicsRes.error);
  fail(blogsRes.error);

  const authors = ((authorsRes.data ?? []) as Author[]).map((author) => ({
    ...author,
    topicCount: 0,
  }));

  const topics: TopicCard[] = (
    (topicsRes.data ?? []) as Array<{
      title: string;
      slug: string;
      description: string;
      authors: { name: string; slug: string } | { name: string; slug: string }[] | null;
      blogs: { id: number }[] | null;
    }>
  ).flatMap((topic) => {
    const author = one(topic.authors);
    if (!author) return [];
    return [
      {
        slug: topic.slug,
        title: topic.title,
        description: topic.description,
        articleCount: topic.blogs?.length ?? 0,
        authorSlug: author.slug,
        authorName: author.name,
      },
    ];
  });

  const articles: ArticleCard[] = (
    (blogsRes.data ?? []) as Array<{
      title: string;
      slug: string;
      excerpt: string;
      content: string;
      cover_url: string | null;
      category_label: string;
      published_at: string;
      topics:
        | {
            title: string;
            slug: string;
            authors:
              | { name: string; slug: string; role: string; avatar_url: string | null }
              | { name: string; slug: string; role: string; avatar_url: string | null }[]
              | null;
          }
        | Array<{
            title: string;
            slug: string;
            authors:
              | { name: string; slug: string; role: string; avatar_url: string | null }
              | { name: string; slug: string; role: string; avatar_url: string | null }[]
              | null;
          }>
        | null;
    }>
  ).flatMap((blog) => {
    const topic = one(blog.topics);
    const author = one(topic?.authors ?? null);
    if (!topic || !author) return [];
    return [
      {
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
      },
    ];
  });

  if (authors.length) {
    const counted = await createPublicClient()
      .from("topics")
      .select("author_id")
      .in(
        "author_id",
        authors.map((author) => author.id),
      );
    fail(counted.error);
    const counts = new Map<number, number>();
    for (const row of (counted.data ?? []) as Array<{ author_id: number }>) {
      counts.set(row.author_id, (counts.get(row.author_id) ?? 0) + 1);
    }
    for (const author of authors) author.topicCount = counts.get(author.id) ?? 0;
  }

  return { authors, topics, articles };
}

export async function searchLibrary(query: string): Promise<SearchResults> {
  "use cache";
  cacheLife("minutes");
  cacheTag("authors", "topics", "blogs");
  const q = query.trim().slice(0, 80);
  if (!q) return { authors: [], topics: [], articles: [] };
  if (!hasPublicSupabase()) return searchBundle(await getBundle(), q);
  try {
    return await searchRemote(q);
  } catch (error) {
    readFailed(error);
    return { authors: [], topics: [], articles: [] };
  }
}
