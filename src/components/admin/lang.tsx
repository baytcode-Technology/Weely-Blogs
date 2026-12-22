"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { setAdminLangAction } from "@/app/admin/actions";
import { adminCopy, type AdminCopy, type AdminLang } from "@/lib/admin-copy";
import { cn } from "@/lib/format";

const AdminLangContext = createContext<{
  lang: AdminLang;
  copy: AdminCopy;
  setLang: (lang: AdminLang) => void;
} | null>(null);

export function AdminLangProvider({ lang, children }: { lang: AdminLang; children: ReactNode }) {
  const router = useRouter();
  const [current, setCurrent] = useState(lang);

  useEffect(() => {
    setCurrent(lang);
  }, [lang]);

  async function setLang(next: AdminLang) {
    if (next === current) return;
    setCurrent(next);
    await setAdminLangAction(next);
    router.refresh();
  }

  return (
    <AdminLangContext.Provider value={{ lang: current, copy: adminCopy(current), setLang }}>
      <div lang={current === "ml" ? "ml" : "en"}>{children}</div>
    </AdminLangContext.Provider>
  );
}

export function useAdminLang() {
  const value = useContext(AdminLangContext);
  if (!value) throw new Error("Admin language is missing.");
  return value;
}

export function AdminLangToggle() {
  const { lang, copy, setLang } = useAdminLang();
  const malayalam = lang === "ml";

  return (
    <div className="px-3 pb-2">
      <p className="px-1 text-[10px] tracking-[0.18em] text-secondary uppercase">{copy.language}</p>
      <button
        type="button"
        role="switch"
        aria-checked={malayalam}
        aria-label={copy.language}
        onClick={() => setLang(malayalam ? "en" : "ml")}
        className="mt-2 flex w-full items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2 text-left text-sm text-white"
      >
        <span className={cn(!malayalam && "font-semibold")}>{copy.english}</span>
        <span
          aria-hidden="true"
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            malayalam ? "bg-secondary" : "bg-white/30",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform",
              malayalam && "translate-x-5",
            )}
          />
        </span>
        <span className={cn(malayalam && "font-semibold")}>{copy.malayalam}</span>
      </button>
    </div>
  );
}

export function AdminLangToggleLight() {
  const { lang, copy, setLang } = useAdminLang();
  const malayalam = lang === "ml";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={malayalam}
      aria-label={copy.language}
      onClick={() => setLang(malayalam ? "en" : "ml")}
      className="mt-6 flex items-center gap-3 rounded-full border border-line bg-card px-3 py-2 text-sm text-ink"
    >
      <span className={cn(!malayalam && "font-semibold text-primary")}>{copy.english}</span>
      <span
        aria-hidden="true"
        className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", malayalam ? "bg-primary" : "bg-line")}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform",
            malayalam && "translate-x-5",
          )}
        />
      </span>
      <span className={cn(malayalam && "font-semibold text-primary")}>{copy.malayalam}</span>
    </button>
  );
}
