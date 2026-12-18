"use client";

import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/format";
import { SearchIcon } from "@/components/site/marks";

export function SearchField({ className }: { className?: string }) {
  const query = useSearchParams().get("q") ?? "";
  return (
    <form action="/search" className={cn("relative", className)}>
      <label className="sr-only" htmlFor="site-search">
        Search authors, topics, articles
      </label>
      <input
        id="site-search"
        key={query}
        name="q"
        defaultValue={query}
        placeholder="Search authors, topics, articles"
        className="w-full rounded-full border border-line bg-card py-2 pr-10 pl-4 text-sm text-ink outline-none placeholder:text-muted focus:border-primary"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute top-1/2 right-3 -translate-y-1/2 text-muted"
      >
        <SearchIcon />
      </button>
    </form>
  );
}

export function SearchFieldFallback({ className }: { className?: string }) {
  return <span className={cn("block h-10 rounded-full border border-line bg-card", className)} />;
}
