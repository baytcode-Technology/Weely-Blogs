import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { ArticleCard } from "@/lib/types";
import { ArrowIcon } from "@/components/site/marks";
import { Avatar, Badge, Photo } from "@/components/ui/media";
import { Bone } from "@/components/ui/skeleton";

const shell = "group card-lift rise flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card";

export function ArticleCardView({ article, index = 0 }: { article: ArticleCard; index?: number }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className={shell}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <span className="relative block aspect-[16/10] overflow-hidden">
        <Photo src={article.coverUrl} alt="" sizes="(min-width: 1024px) 30vw, 100vw" />
        <Badge className="absolute top-4 left-4">{article.category}</Badge>
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="font-serif text-2xl leading-snug text-ink">{article.title}</span>
        <span className="mt-2 text-sm text-muted">
          {formatDate(article.publishedAt)} · {article.readingMinutes} min read
        </span>
        <span className="mt-3 flex items-center gap-2">
          <Avatar name={article.authorName} src={article.authorAvatar} className="h-8 w-8 text-xs" />
          <span className="text-sm font-semibold text-ink">{article.authorName}</span>
        </span>
        <span className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{article.excerpt}</span>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Read More <ArrowIcon />
        </span>
      </span>
    </Link>
  );
}

export function ArticleCardSkeleton() {
  return (
    <article className={shell}>
      <span className="relative block aspect-[16/10]">
        <Bone className="h-full w-full rounded-none" />
        <Bone className="absolute top-4 left-4 h-6 w-28 rounded-full" />
      </span>
      <span className="flex flex-1 flex-col p-5">
        <Bone className="h-7 w-11/12" />
        <Bone className="mt-2 h-7 w-3/5" />
        <Bone className="mt-3 h-4 w-2/5" />
        <span className="mt-3 flex items-center gap-2">
          <Bone className="h-8 w-8 rounded-full" />
          <Bone className="h-4 w-28" />
        </span>
        <Bone className="mt-3 h-4 w-full" />
        <Bone className="mt-2 h-4 w-4/5" />
        <Bone className="mt-4 h-4 w-24" />
      </span>
    </article>
  );
}
