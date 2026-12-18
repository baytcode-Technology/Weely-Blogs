import { ArticleCardSkeleton } from "@/components/cards/article-card";
import { ArticleRowSkeleton, RelatedCardSkeleton } from "@/components/cards/article-row";
import { AuthorCardSkeleton } from "@/components/cards/author-card";
import { TopicCardSkeleton } from "@/components/cards/topic-card";
import { CardGrid, LatestHeading, PageHeader } from "@/components/site/chrome";
import { Bone } from "@/components/ui/skeleton";

export function HeroSkeleton() {
  return (
    <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <Bone className="h-3 w-36" />
        <Bone className="mt-5 h-14 w-full max-w-xl" />
        <Bone className="mt-3 h-14 w-4/5 max-w-md" />
        <Bone className="mt-6 h-5 w-full max-w-md" />
        <Bone className="mt-2 h-5 w-2/3 max-w-xs" />
        <Bone className="mt-8 h-12 w-40 rounded-lg" />
      </div>
      <Bone className="aspect-[16/11] w-full rounded-2xl" />
    </section>
  );
}

export function ArticleGridSkeleton() {
  return (
    <CardGrid>
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
    </CardGrid>
  );
}

export function HomeSkeleton() {
  return (
    <div className="space-y-16">
      <HeroSkeleton />
      <section>
        <LatestHeading />
        <div className="mt-8">
          <ArticleGridSkeleton />
        </div>
      </section>
    </div>
  );
}

export function AuthorsSkeleton() {
  return (
    <div>
      <PageHeader
        eyebrow="Our scholars"
        title="Authors"
        subtitle="Writers and teachers of this masjid."
      />
      <CardGrid>
        {Array.from({ length: 6 }, (_, index) => (
          <AuthorCardSkeleton key={index} />
        ))}
      </CardGrid>
    </div>
  );
}

export function AuthorProfileSkeleton() {
  return (
    <div>
      <Bone className="mb-6 h-4 w-64" />
      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:p-8">
        <Bone className="h-36 w-36 shrink-0 rounded-full" />
        <div className="flex-1">
          <Bone className="h-3 w-16" />
          <Bone className="mt-3 h-10 w-72" />
          <Bone className="mt-4 h-4 w-full max-w-lg" />
          <Bone className="mt-2 h-4 w-4/5 max-w-md" />
          <Bone className="mt-5 h-px w-40" />
        </div>
      </div>
      <Bone className="mt-10 mb-5 h-8 w-28" />
      <div className="grid gap-4 md:grid-cols-2">
        <TopicCardSkeleton />
        <TopicCardSkeleton />
        <TopicCardSkeleton />
        <TopicCardSkeleton />
      </div>
    </div>
  );
}

export function TopicSkeleton() {
  return (
    <div>
      <Bone className="mb-6 h-4 w-80" />
      <Bone className="h-3 w-16" />
      <Bone className="mt-3 h-14 w-48" />
      <div className="mt-4 flex items-center gap-3">
        <Bone className="h-4 w-72" />
        <Bone className="h-12 w-12 rounded-full" />
      </div>
      <div className="mt-8 space-y-4">
        <ArticleRowSkeleton />
        <ArticleRowSkeleton />
        <ArticleRowSkeleton />
        <ArticleRowSkeleton />
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <article className="mx-auto max-w-3xl">
      <Bone className="mb-6 h-4 w-80" />
      <Bone className="h-6 w-36 rounded-full" />
      <Bone className="mt-4 h-12 w-full" />
      <Bone className="mt-3 h-12 w-4/5" />
      <div className="mt-5 flex items-center gap-3">
        <Bone className="h-10 w-10 rounded-full" />
        <div>
          <Bone className="h-4 w-40" />
          <Bone className="mt-2 h-3 w-48" />
        </div>
      </div>
      <Bone className="mt-6 aspect-[16/7] w-full rounded-2xl" />
      <Bone className="mt-8 h-4 w-full" />
      <Bone className="mt-3 h-4 w-full" />
      <Bone className="mt-3 h-4 w-11/12" />
      <Bone className="mt-8 h-28 w-full rounded-md" />
      <Bone className="mt-8 h-4 w-full" />
      <Bone className="mt-3 h-4 w-5/6" />
      <Bone className="mt-12 h-8 w-56" />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <RelatedCardSkeleton />
        <RelatedCardSkeleton />
      </div>
    </article>
  );
}

export function SearchSkeleton() {
  return (
    <div>
      <Bone className="h-12 w-80" />
      <Bone className="mt-3 h-4 w-24" />
      <Bone className="mt-8 h-3 w-24" />
      <Bone className="mt-3 h-20 w-full rounded-2xl" />
      <Bone className="mt-8 h-3 w-20" />
      <Bone className="mt-3 h-20 w-full rounded-2xl" />
      <Bone className="mt-8 h-3 w-24" />
      <div className="mt-3 space-y-3">
        <ArticleRowSkeleton />
        <ArticleRowSkeleton />
        <ArticleRowSkeleton />
      </div>
    </div>
  );
}
