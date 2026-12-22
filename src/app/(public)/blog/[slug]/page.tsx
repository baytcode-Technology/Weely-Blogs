import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/article/article-body";
import { RelatedCard } from "@/components/cards/article-row";
import { ArticleSkeleton } from "@/components/skeletons/pages";
import { Breadcrumbs } from "@/components/site/chrome";
import { Avatar, Badge, Photo } from "@/components/ui/media";
import { getBundle } from "@/lib/bundle";
import { formatDate } from "@/lib/format";
import { articleDetail } from "@/lib/view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = articleDetail(await getBundle(), slug);
  return {
    title: detail?.article.title ?? "Article",
    description: detail?.article.excerpt,
  };
}

export default function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleScreen params={params} />
    </Suspense>
  );
}

async function ArticleScreen({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = articleDetail(await getBundle(), slug);
  if (!detail) notFound();
  const { article, content, related } = detail;
  return (
    <article className="rise mx-auto max-w-3xl">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/authors", label: "Authors" },
          { href: `/authors/${article.authorSlug}`, label: article.authorName },
          { href: `/authors/${article.authorSlug}/${article.topicSlug}`, label: article.topicTitle },
        ]}
      />
      <Badge>{article.category}</Badge>
      <h1 className="mt-4 font-serif text-4xl leading-snug text-ink sm:text-5xl">{article.title}</h1>
      <div className="mt-5 flex items-center gap-3">
        <Avatar name={article.authorName} src={article.authorAvatar} className="h-10 w-10 text-sm" />
        <div>
          <p className="font-semibold text-primary">{article.authorName}</p>
          <p className="text-sm text-muted">
            {formatDate(article.publishedAt)} · {article.readingMinutes} min read
          </p>
        </div>
      </div>
      <div className="relative mt-6 aspect-[16/7] overflow-hidden rounded-2xl border border-line">
        <Photo src={article.coverUrl} alt="" sizes="(min-width: 768px) 720px, 100vw" priority />
      </div>
      <ArticleBody content={content} />
      {related.length ? (
        <section className="mt-12">
          <h2 className="font-serif text-2xl leading-snug text-ink">More from this topic</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <RelatedCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
