import { Suspense } from "react";
import { ArticlesForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
import { adminCopy } from "@/lib/admin-copy";
import { getAdminLang } from "@/lib/admin-lang";
import { getBundle } from "@/lib/bundle";

export default function ArticlesAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<RecordAdminSkeleton />}>
      <ArticlesScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function ArticlesScreen({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string | string[] }>;
}) {
  const params = await searchParams;
  const edit = Array.isArray(params.edit) ? params.edit[0] : params.edit;
  const [bundle, lang] = await Promise.all([getBundle(), getAdminLang()]);
  const copy = adminCopy(lang);
  return (
    <div>
      <AdminHeading title={copy.articlesTitle} subtitle={copy.articlesSubtitle} />
      <ArticlesForm
        authors={bundle.authors}
        topics={bundle.topics}
        blogs={bundle.blogs}
        editingSlug={edit}
      />
    </div>
  );
}
