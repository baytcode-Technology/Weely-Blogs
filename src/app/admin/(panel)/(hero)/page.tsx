import Link from "next/link";
import { Suspense } from "react";
import { AdminHeading } from "@/components/admin/ui";
import { HeroForm } from "@/components/admin/forms";
import { DataTable } from "@/components/admin/ui";
import { HeroAdminSkeleton } from "@/components/admin/skeletons";
import { adminCopy } from "@/lib/admin-copy";
import { getAdminLang } from "@/lib/admin-lang";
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
  const [bundle, lang] = await Promise.all([getBundle(), getAdminLang()]);
  const copy = adminCopy(lang);
  const articles = articleCards(bundle).slice(0, 8);
  return (
    <div>
      <AdminHeading title={copy.heroTitle} subtitle={copy.heroSubtitle} />
      <HeroForm settings={bundle.settings} />
      <DataTable caption={copy.latestArticles} headers={[copy.title, copy.author, copy.topic, copy.date, copy.actions]}>
        {articles.map((article) => (
          <tr key={article.slug}>
            <td className="px-5 py-3">{article.title}</td>
            <td className="px-5 py-3 text-muted">{article.authorName}</td>
            <td className="px-5 py-3 text-muted">{article.topicTitle}</td>
            <td className="px-5 py-3 text-muted">
              {new Intl.DateTimeFormat(lang === "ml" ? "ml-IN" : "en-US", {
                month: "short",
                day: "numeric",
                timeZone: "UTC",
              }).format(new Date(article.publishedAt))}
            </td>
            <td className="px-5 py-3">
              <Link href={`/admin/articles?edit=${article.slug}`} className="text-sm font-semibold text-primary">
                {copy.edit}
              </Link>
            </td>
          </tr>
        ))}
      </DataTable>
    </div>
  );
}
