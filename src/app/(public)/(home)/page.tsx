import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleCardView } from "@/components/cards/article-card";
import { CardGrid, EmptyFrame, HeroTitle, LatestHeading } from "@/components/site/chrome";
import { ArticleGridSkeleton, HeroSkeleton } from "@/components/skeletons/pages";
import { Photo } from "@/components/ui/media";
import { getBundle } from "@/lib/bundle";
import { articleCards } from "@/lib/view";

export const metadata: Metadata = {
  title: { absolute: "സന്ദേശം — Blog & News" },
};

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Suspense fallback={<HeroSkeleton />}>
        <Hero />
      </Suspense>
      <section id="latest">
        <LatestHeading />
        <div className="mt-8">
          <Suspense fallback={<ArticleGridSkeleton />}>
            <LatestArticles />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

async function Hero() {
  const { settings } = await getBundle();
  return (
    <section className="rise grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="text-xs font-semibold tracking-[0.28em] text-secondary">{settings.hero_eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-primary sm:text-6xl">
          <HeroTitle title={settings.hero_title} />
        </h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-muted">{settings.hero_subtitle}</p>
        <Link
          href="#latest"
          className="mt-8 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Explore Articles
        </Link>
      </div>
      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-line">
        <Photo src={settings.hero_image_url} alt="" sizes="(min-width: 1024px) 46vw, 100vw" priority />
      </div>
    </section>
  );
}

async function LatestArticles() {
  const articles = articleCards(await getBundle()).slice(0, 3);
  if (!articles.length) {
    return (
      <EmptyFrame
        title="The library is quiet"
        body="New articles will appear here as soon as an author publishes one."
      />
    );
  }
  return (
    <CardGrid>
      {articles.map((article, index) => (
        <ArticleCardView key={article.slug} article={article} index={index} />
      ))}
    </CardGrid>
  );
}
