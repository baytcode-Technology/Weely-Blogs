import { Suspense } from "react";
import { ArticlesForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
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
  const bundle = await getBundle();
  return (
    <div>
      <AdminHeading
        title="Articles"
        subtitle="Add one section per part of a പതിപ്പ്. Those titles become the ഉള്ളടക്കം on the article page."
      />
      <ArticlesForm
        authors={bundle.authors}
        topics={bundle.topics}
        blogs={bundle.blogs}
        editingSlug={edit}
      />
    </div>
  );
}
