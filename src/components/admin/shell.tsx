"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/admin/actions";
import { AdminLangProvider, AdminLangToggle, useAdminLang } from "@/components/admin/lang";
import { StarMark } from "@/components/site/marks";
import type { AdminLang } from "@/lib/admin-copy";
import { cn } from "@/lib/format";

export function AdminShell({
  children,
  local = false,
  lang,
}: {
  children: ReactNode;
  local?: boolean;
  lang: AdminLang;
}) {
  return (
    <AdminLangProvider lang={lang}>
      <AdminFrame local={local}>{children}</AdminFrame>
    </AdminLangProvider>
  );
}

function AdminFrame({ children, local }: { children: ReactNode; local: boolean }) {
  const pathname = usePathname();
  const { copy } = useAdminLang();
  const items = [
    { href: "/admin", label: copy.hero },
    { href: "/admin/authors", label: copy.authors },
    { href: "/admin/topics", label: copy.topics },
    { href: "/admin/articles", label: copy.articles },
  ];

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-64 shrink-0 flex-col bg-primary text-white">
        <div className="flex items-center gap-3 px-6 py-7">
          <StarMark className="h-7 w-7 text-secondary" />
          <span className="leading-snug">
            <span className="block font-malayalam text-xl leading-snug font-semibold">സന്ദേശം</span>
            <span className="mt-1 block text-[10px] tracking-[0.28em] text-secondary">{copy.admin}</span>
          </span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3" aria-label={copy.admin}>
          {items.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm",
                  active ? "bg-secondary-soft font-semibold text-primary" : "text-white/85 hover:bg-white/10",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <AdminLangToggle />
        <form action={signOutAction} className="p-3">
          <button type="submit" className="w-full rounded-xl px-4 py-2.5 text-left text-sm text-white/80 hover:bg-white/10">
            {copy.signOut}
          </button>
        </form>
      </aside>
      <div className="min-w-0 flex-1">
        {local ? (
          <p className="border-b border-line bg-secondary-soft px-6 py-2 text-sm text-primary sm:px-10">{copy.localNotice}</p>
        ) : null}
        <div className="px-6 py-8 sm:px-10">{children}</div>
      </div>
    </div>
  );
}
