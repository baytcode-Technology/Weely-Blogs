import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthorCardView } from "@/components/cards/author-card";
import { CardGrid, EmptyFrame, PageHeader } from "@/components/site/chrome";
import { AuthorCardSkeleton } from "@/components/cards/author-card";
import { getBundle } from "@/lib/bundle";
import { authorCards } from "@/lib/view";

export const metadata: Metadata = { title: "Authors" };

export default function AuthorsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Our scholars"
        title="Authors"
        subtitle="Writers and teachers of this masjid."
      />
      <Suspense
        fallback={
          <CardGrid>
            {Array.from({ length: 6 }, (_, index) => (
              <AuthorCardSkeleton key={index} />
            ))}
          </CardGrid>
        }
      >
        <AuthorList />
      </Suspense>
    </div>
  );
}

async function AuthorList() {
  const authors = authorCards(await getBundle());
  if (!authors.length) {
    return (
      <EmptyFrame title="No authors yet" body="Authors added in the admin panel will be listed here." />
    );
  }
  return (
    <CardGrid>
      {authors.map((author, index) => (
        <AuthorCardView key={author.slug} author={author} index={index} />
      ))}
    </CardGrid>
  );
}
