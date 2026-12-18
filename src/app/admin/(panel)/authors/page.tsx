import { Suspense } from "react";
import { AuthorsForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
import { getBundle } from "@/lib/bundle";

export default function AuthorsAdminPage() {
  return (
    <Suspense fallback={<RecordAdminSkeleton />}>
      <AuthorsScreen />
    </Suspense>
  );
}

async function AuthorsScreen() {
  const bundle = await getBundle();
  return (
    <div>
      <AdminHeading title="Authors" subtitle="The people whose topics and articles fill the library." />
      <AuthorsForm authors={bundle.authors} />
    </div>
  );
}
