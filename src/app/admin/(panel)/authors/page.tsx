import { Suspense } from "react";
import { AuthorsForm } from "@/components/admin/forms";
import { RecordAdminSkeleton } from "@/components/admin/skeletons";
import { AdminHeading } from "@/components/admin/ui";
import { adminCopy } from "@/lib/admin-copy";
import { getAdminLang } from "@/lib/admin-lang";
import { getBundle } from "@/lib/bundle";

export default function AuthorsAdminPage() {
  return (
    <Suspense fallback={<RecordAdminSkeleton />}>
      <AuthorsScreen />
    </Suspense>
  );
}

async function AuthorsScreen() {
  const [bundle, lang] = await Promise.all([getBundle(), getAdminLang()]);
  const copy = adminCopy(lang);
  return (
    <div>
      <AdminHeading title={copy.authorsTitle} subtitle={copy.authorsSubtitle} />
      <AuthorsForm authors={bundle.authors} />
    </div>
  );
}
