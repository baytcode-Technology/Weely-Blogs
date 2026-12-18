import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { ArticleCard } from "@/lib/types";
import { ArrowIcon } from "@/components/site/marks";
import { Badge, Photo } from "@/components/ui/media";
import { Bone } from "@/components/ui/skeleton";

const shell = "group card-lift rise flex flex-col gap-4 rounded-2xl border border-line bg-card p-4 sm:flex-row sm:items-center";

export function ArticleRow({ article, index = 0 }: { article: ArticleCard; index?: number }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className={shell}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl sm:aspect-square sm:w-36 sm:shrink-0">
        <Photo src={article.coverUrl} alt="" sizes="144px" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-serif text-2xl leading-snug text-primary">{article.title}</span>
        <span className="mt-1 block text-sm text-muted">
          {formatDate(article.publishedAt)} · {article.readingMinutes} min read
        </span>
        <span className="mt-2 line-clamp-2 block text-sm leading-6 text-muted">{article.excerpt}</span>
      </span>
      <span className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
        <Badge>{article.category}</Badge>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Read More <ArrowIcon />
        </span>
      </span>
    </Link>
  );
}

export function ArticleRowSkeleton() {
  return (
    <article className={shell}>
      <Bone className="aspect-[16/10] w-full rounded-xl sm:aspect-square sm:w-36 sm:shrink-0" />
      <span className="min-w-0 flex-1">
        <Bone className="h-7 w-4/5" />
        <Bone className="mt-2 h-4 w-40" />
        <Bone className="mt-3 h-4 w-full" />
        <Bone className="mt-2 h-4 w-3/4" />
      </span>
      <span className="flex shrink-0 flex-col items-end gap-6">
        <Bone className="h-6 w-28 rounded-full" />
        <Bone className="h-4 w-24" />
      </span>
    </article>
  );
}

export function RelatedCard({ article }: { article: ArticleCard }) {
  return (
    <Link href={`/blog/${article.slug}`} className="card-lift group flex gap-3 rounded-2xl border border-line bg-card p-3">
      <span className="relative block h-20 w-24 shrink-0 overflow-hidden rounded-lg">
        <Photo src={article.coverUrl} alt="" sizes="96px" />
      </span>
      <span className="min-w-0">
        <span className="block font-serif text-lg leading-snug text-ink">{article.title}</span>
        <span className="mt-1 line-clamp-2 block text-sm leading-6 text-muted">{article.excerpt}</span>
      </span>
    </Link>
  );
}

export function RelatedCardSkeleton() {
  return (
    <article className="flex gap-3 rounded-2xl border border-line bg-card p-3">
      <Bone className="h-20 w-24 shrink-0 rounded-lg" />
      <span className="min-w-0 flex-1">
        <Bone className="h-5 w-4/5" />
        <Bone className="mt-2 h-4 w-full" />
        <Bone className="mt-2 h-4 w-2/3" />
      </span>
    </article>
  );
}
