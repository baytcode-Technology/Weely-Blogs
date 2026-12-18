import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-secondary bg-primary text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-malayalam text-2xl leading-none font-semibold">സന്ദേശം</p>
        <nav className="flex gap-6 text-sm text-white/80" aria-label="Footer">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/authors" className="hover:text-white">
            Authors
          </Link>
        </nav>
      </div>
    </footer>
  );
}
