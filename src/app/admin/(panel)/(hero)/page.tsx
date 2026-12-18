import Link from "next/link";
import { Suspense } from "react";
import { AdminHeading } from "@/components/admin/ui";
import { HeroForm } from "@/components/admin/forms";
import { DataTable } from "@/components/admin/ui";
import { HeroAdminSkeleton } from "@/components/admin/skeletons";
import { getBundle } from "@/lib/bundle";
import { articleCards } from "@/lib/view";

export default function HeroAdminPage() {
  return (
    <Suspense fallback={<HeroAdminSkeleton />}>
      <HeroScreen />
    </Suspense>
  );
}

async function HeroScreen() {
  const bundle = await getBundle();
  const articles = articleCards(bundle).slice(0, 8);
  return (
    <div>
      <AdminHeading title="Hero" subtitle="The image and words on the landing page." />
      <HeroForm settings={bundle.settings} />
      <DataTable caption="Latest articles" headers={["Title", "Author", "Topic", "Date", "Actions"]}>
        {articles.map((article) => (
          <tr key={article.slug}>
            <td className="px-5 py-3">{article.title}</td>
            <td className="px-5 py-3 text-muted">{article.authorName}</td>
            <td className="px-5 py-3 text-muted">{article.topicTitle}</td>
            <td className="px-5 py-3 text-muted">
              {new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
                new Date(article.publishedAt),
              )}
            </td>
            <td className="px-5 py-3">
              <Link href={`/admin/articles?edit=${article.slug}`} className="text-sm font-semibold text-primary">
                Edit
              </Link>
            </td>
          </tr>
        ))}
      </DataTable>
    </div>
  );
}
