import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-5 py-24 text-center">
        <p className="text-xs font-semibold tracking-[0.24em] text-secondary">MISSING</p>
        <h1 className="mt-3 font-serif text-5xl leading-snug text-primary">That page is not in the library</h1>
        <Link href="/" className="mt-6 text-sm font-semibold text-primary">
          Back to the latest articles
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
