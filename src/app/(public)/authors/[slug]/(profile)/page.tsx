import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TopicCardView } from "@/components/cards/topic-card";
import { AuthorProfileSkeleton } from "@/components/skeletons/pages";
import { Breadcrumbs, EmptyFrame } from "@/components/site/chrome";
import { Avatar } from "@/components/ui/media";
import { getBundle } from "@/lib/bundle";
import { authorProfile } from "@/lib/view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = authorProfile(await getBundle(), slug);
  return { title: profile?.author.name ?? "Author" };
}

export default function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<AuthorProfileSkeleton />}>
      <AuthorScreen params={params} />
    </Suspense>
  );
}

async function AuthorScreen({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = authorProfile(await getBundle(), slug);
  if (!profile) notFound();
  const { author, topics } = profile;
  return (
    <div className="rise">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/authors", label: "Authors" }, { label: author.name }]} />
      <section className="flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:p-8">
        <Avatar name={author.name} src={author.avatar_url} className="h-36 w-36 text-3xl" />
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-secondary uppercase">{author.role}</p>
          <h1 className="mt-2 font-serif text-4xl leading-snug text-primary sm:text-5xl">{author.name}</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{author.bio}</p>
          <span className="mt-5 block h-px w-40 bg-secondary" />
        </div>
      </section>
      <h2 className="mt-10 mb-5 font-serif text-3xl leading-snug text-ink">Topics</h2>
      {topics.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((topic, index) => (
            <TopicCardView key={topic.slug} topic={topic} index={index} />
          ))}
        </div>
      ) : (
        <EmptyFrame title="No topics yet" body="Topics this author writes about will be listed here." />
      )}
    </div>
  );
}
