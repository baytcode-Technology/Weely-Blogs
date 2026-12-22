import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleRow } from "@/components/cards/article-row";
import { SearchSkeleton } from "@/components/skeletons/pages";
import { ArrowIcon, StarMark } from "@/components/site/marks";
import { EmptyFrame } from "@/components/site/chrome";
import { Avatar } from "@/components/ui/media";
import { searchLibrary } from "@/lib/bundle";
import type { SearchResults } from "@/lib/types";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<SearchSkeleton />}>
      <SearchScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchScreen({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = (raw ?? "").trim().slice(0, 80);
  if (!query) {
    return (
      <EmptyFrame
        title="Search the library"
        body="Look for an author, a topic, or the title of an article."
      />
    );
  }
  const results = await searchLibrary(query);
  const total = results.authors.length + results.topics.length + results.articles.length;
  return (
    <div className="rise">
      <h1 className="font-serif text-4xl leading-snug text-primary sm:text-5xl">Results for “{query}”</h1>
      <p className="mt-2 text-muted">
        {total} {total === 1 ? "match" : "matches"}
      </p>
      {total === 0 ? (
        <div className="mt-8">
          <EmptyFrame title="Nothing matches" body="Try a name, a topic, or a few words from a title." />
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          <AuthorHits results={results} />
          <TopicHits results={results} />
          <ArticleHits results={results} />
        </div>
      )}
    </div>
  );
}

function AuthorHits({ results }: { results: SearchResults }) {
  if (!results.authors.length) return null;
  return (
    <section>
      <h2 className="text-xs font-semibold tracking-[0.2em] text-secondary">AUTHORS</h2>
      <div className="mt-3 space-y-3">
        {results.authors.map((author) => (
          <Link
            key={author.slug}
            href={`/authors/${author.slug}`}
            className="card-lift flex items-center gap-4 rounded-2xl border border-line bg-card px-4 py-3"
          >
            <Avatar name={author.name} src={author.avatar_url} className="h-12 w-12" />
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-xl text-ink">{author.name}</span>
              <span className="block text-sm text-muted">{author.role}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View profile <ArrowIcon />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function TopicHits({ results }: { results: SearchResults }) {
  if (!results.topics.length) return null;
  return (
    <section>
      <h2 className="text-xs font-semibold tracking-[0.2em] text-secondary">TOPICS</h2>
      <div className="mt-3 space-y-3">
        {results.topics.map((topic) => (
          <Link
            key={`${topic.authorSlug}-${topic.slug}`}
            href={`/authors/${topic.authorSlug}/${topic.slug}`}
            className="card-lift flex items-center gap-4 rounded-2xl border border-line bg-card px-4 py-4"
          >
            <StarMark className="h-8 w-8 text-secondary" />
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-xl text-ink">{topic.title}</span>
              <span className="block text-sm text-muted">by {topic.authorName}</span>
            </span>
            <span className="text-sm text-muted">
              {topic.articleCount} {topic.articleCount === 1 ? "article" : "articles"}
            </span>
            <ArrowIcon className="text-primary" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function ArticleHits({ results }: { results: SearchResults }) {
  if (!results.articles.length) return null;
  return (
    <section>
      <h2 className="text-xs font-semibold tracking-[0.2em] text-secondary">ARTICLES</h2>
      <div className="mt-3 space-y-3">
        {results.articles.map((article, index) => (
          <ArticleRow key={article.slug} article={article} index={index} />
        ))}
      </div>
    </section>
  );
}
