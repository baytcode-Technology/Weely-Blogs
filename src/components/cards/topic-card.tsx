import Link from "next/link";
import type { TopicCard } from "@/lib/types";
import { ArrowIcon, StarMark } from "@/components/site/marks";
import { Bone } from "@/components/ui/skeleton";

const shell = "card-lift rise flex items-center gap-4 rounded-2xl border border-line bg-card p-5";

export function TopicCardView({ topic, index = 0 }: { topic: TopicCard; index?: number }) {
  return (
    <Link
      href={`/authors/${topic.authorSlug}/${topic.slug}`}
      className={shell}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <StarMark className="h-11 w-11 shrink-0 text-secondary" />
      <span className="min-w-0 flex-1">
        <span className="block font-serif text-2xl leading-snug text-ink">{topic.title}</span>
        <span className="mt-1 block text-sm text-muted">{topic.description}</span>
        <span className="mt-1 block text-sm text-muted">
          {topic.articleCount} {topic.articleCount === 1 ? "article" : "articles"}
        </span>
      </span>
      <ArrowIcon className="shrink-0 text-primary" />
    </Link>
  );
}

export function TopicCardSkeleton() {
  return (
    <article className={shell}>
      <Bone className="h-11 w-11 shrink-0 rounded-lg" />
      <span className="min-w-0 flex-1">
        <Bone className="h-7 w-32" />
        <Bone className="mt-2 h-4 w-48" />
        <Bone className="mt-2 h-4 w-20" />
      </span>
      <Bone className="h-4 w-4 shrink-0 rounded-full" />
    </article>
  );
}
