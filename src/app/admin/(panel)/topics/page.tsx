import { Suspense } from "react";
import { TopicsForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
import { getBundle } from "@/lib/bundle";

export default function TopicsAdminPage() {
  return (
    <Suspense fallback={<RecordAdminSkeleton />}>
      <TopicsScreen />
    </Suspense>
  );
}

async function TopicsScreen() {
  const bundle = await getBundle();
  return (
    <div>
      <AdminHeading title="Topics" subtitle="Each topic belongs to one author." />
      <TopicsForm authors={bundle.authors} topics={bundle.topics} />
    </div>
  );
}
