import { Suspense } from "react";
import { TopicsForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
import { adminCopy } from "@/lib/admin-copy";
import { getAdminLang } from "@/lib/admin-lang";
import { getBundle } from "@/lib/bundle";

export default function TopicsAdminPage() {
  return (
    <Suspense fallback={<RecordAdminSkeleton />}>
      <TopicsScreen />
    </Suspense>
  );
}

async function TopicsScreen() {
  const [bundle, lang] = await Promise.all([getBundle(), getAdminLang()]);
  const copy = adminCopy(lang);
  return (
    <div>
      <AdminHeading title={copy.topicsTitle} subtitle={copy.topicsSubtitle} />
      <TopicsForm authors={bundle.authors} topics={bundle.topics} />
    </div>
  );
}
