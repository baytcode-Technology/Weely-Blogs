"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/authors", label: "Authors" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-7" aria-label="Primary">
      {links.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            data-active={active}
            aria-current={active ? "page" : undefined}
            className="nav-link text-sm text-ink"
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function NavLinksFallback() {
  return (
    <nav className="flex items-center gap-7 text-sm text-ink" aria-hidden="true">
      <span>Home</span>
      <span>Authors</span>
    </nav>
  );
}
