import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { StarMark } from "@/components/site/marks";
import { hasPublicSupabase } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  const connected = hasPublicSupabase();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-16">
      <StarMark className="h-10 w-10 text-secondary" />
      <p className="mt-4 font-malayalam text-3xl leading-none font-semibold text-primary">സന്ദേശം</p>
      <p className="mt-1 text-xs tracking-[0.28em] text-secondary">ADMIN</p>
      {connected ? (
        <LoginForm />
      ) : (
        <div className="mt-8 w-full max-w-md rounded-2xl border border-line bg-card p-8 text-center">
          <p className="text-muted">
            Add the Supabase URL and publishable key, create an admin user, and set app metadata role to admin.
          </p>
          {process.env.NODE_ENV === "development" ? (
            <Link href="/admin" className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white">
              Continue on this machine
            </Link>
          ) : null}
        </div>
      )}
    </main>
  );
}
