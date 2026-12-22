import Link from "next/link";
import type { AuthorCard } from "@/lib/types";
import { ArrowIcon } from "@/components/site/marks";
import { Avatar } from "@/components/ui/media";
import { Bone } from "@/components/ui/skeleton";

const shell = "card-lift rise flex h-full flex-col items-center rounded-2xl border border-line bg-card px-6 py-8 text-center";

export function AuthorCardView({ author, index = 0 }: { author: AuthorCard; index?: number }) {
  return (
    <Link
      href={`/authors/${author.slug}`}
      className={shell}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Avatar name={author.name} src={author.avatar_url} className="h-28 w-28 text-2xl" />
      <span className="mt-5 font-serif text-2xl leading-snug text-ink">{author.name}</span>
      <span className="mt-1 text-sm text-muted">{author.role}</span>
      <span className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{author.bio}</span>
      <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary-soft px-3 py-1 text-xs font-medium text-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
        {author.topicCount} {author.topicCount === 1 ? "topic" : "topics"}
      </span>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        View topics <ArrowIcon />
      </span>
    </Link>
  );
}

export function AuthorCardSkeleton() {
  return (
    <article className={shell}>
      <Bone className="h-28 w-28 rounded-full" />
      <Bone className="mt-5 h-7 w-40" />
      <Bone className="mt-2 h-4 w-20" />
      <Bone className="mt-3 h-4 w-full" />
      <Bone className="mt-4 h-6 w-24 rounded-full" />
      <Bone className="mt-4 h-4 w-28" />
    </article>
  );
}
