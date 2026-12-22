import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleRow } from "@/components/cards/article-row";
import { TopicSkeleton } from "@/components/skeletons/pages";
import { Breadcrumbs, EmptyFrame } from "@/components/site/chrome";
import { Avatar } from "@/components/ui/media";
import { getBundle } from "@/lib/bundle";
import { topicDetail } from "@/lib/view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; topic: string }>;
}): Promise<Metadata> {
  const { slug, topic: topicSlug } = await params;
  const detail = topicDetail(await getBundle(), slug, topicSlug);
  return { title: detail?.topic.title ?? "Topic" };
}

export default function TopicPage({ params }: { params: Promise<{ slug: string; topic: string }> }) {
  return (
    <Suspense fallback={<TopicSkeleton />}>
      <TopicScreen params={params} />
    </Suspense>
  );
}

async function TopicScreen({ params }: { params: Promise<{ slug: string; topic: string }> }) {
  const { slug, topic: topicSlug } = await params;
  const detail = topicDetail(await getBundle(), slug, topicSlug);
  if (!detail) notFound();
  const { author, topic, articles } = detail;
  return (
    <div className="rise">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/authors", label: "Authors" },
          { href: `/authors/${author.slug}`, label: author.name },
          { label: topic.title },
        ]}
      />
      <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">Topic</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-5xl leading-snug text-primary sm:text-6xl">{topic.title}</h1>
        <Avatar name={author.name} src={author.avatar_url} className="h-14 w-14 text-lg" />
      </div>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        {topic.description} Written by <span className="font-semibold text-ink">{author.name}</span>.
      </p>
      <div className="mt-8 space-y-4">
        {articles.length ? (
          articles.map((article, index) => <ArticleRow key={article.slug} article={article} index={index} />)
        ) : (
          <EmptyFrame title="No articles in this topic" body="Pieces published under this topic will line up here." />
        )}
      </div>
    </div>
  );
}
