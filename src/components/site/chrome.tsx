import type { ReactNode } from "react";
import Link from "next/link";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-10">
      <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-5xl leading-snug text-primary sm:text-6xl">{title}</h1>
      {subtitle ? <p className="mt-3 max-w-2xl text-lg text-muted">{subtitle}</p> : null}
    </header>
  );
}

export function LatestHeading() {
  return (
    <h2 className="font-serif text-4xl leading-snug text-ink">
      Latest Articles
      <span className="mt-3 block h-px w-16 bg-secondary" />
    </h2>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ href?: string; label: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {index > 0 ? <span className="px-2 text-muted">/</span> : null}
          {item.href ? (
            <Link href={item.href} className="hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function EmptyFrame({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-card px-6 py-16 text-center">
      <h2 className="font-serif text-3xl leading-snug text-primary">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-muted">{body}</p>
    </div>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function HeroTitle({ title }: { title: string }) {
  const parts = title.split(/(?<=\.)\s+/).filter(Boolean);
  if (parts.length < 3) return title;
  return (
    <>
      {parts[0]} {parts[1]}
      <br />
      {parts.slice(2).join(" ")}
    </>
  );
}
