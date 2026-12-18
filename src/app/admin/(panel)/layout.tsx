import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/shell";
import { AdminFrameSkeleton } from "@/components/admin/skeletons";
import { hasPublicSupabase, readAdminRole } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminFrameSkeleton />}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ children }: { children: ReactNode }) {
  if (!hasPublicSupabase()) {
    if (process.env.NODE_ENV !== "development") redirect("/admin/login");
    return <AdminShell local>{children}</AdminShell>;
  }
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (readAdminRole(data?.claims) !== "admin") redirect("/admin/login");
  return <AdminShell>{children}</AdminShell>;
}
