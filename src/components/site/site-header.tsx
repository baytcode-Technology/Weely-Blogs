import Link from "next/link";
import { Suspense } from "react";
import { SearchIcon, StarMark } from "@/components/site/marks";
import { NavLinks, NavLinksFallback } from "@/components/site/nav-links";
import { SearchField, SearchFieldFallback } from "@/components/site/search-field";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <StarMark className="h-8 w-8 text-secondary" />
          <span className="leading-none">
            <span className="block font-malayalam text-[1.85rem] leading-none font-semibold text-primary">സന്ദേശം</span>
            <span className="mt-1 block text-[10px] tracking-[0.28em] text-secondary">BLOG & NEWS</span>
          </span>
        </Link>
        <div className="flex items-center gap-7">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
          <Link href="/search" aria-label="Search" className="text-ink md:hidden">
            <SearchIcon />
          </Link>
          <Suspense fallback={<SearchFieldFallback className="hidden w-72 md:block" />}>
            <SearchField className="hidden w-56 md:block lg:w-72" />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
