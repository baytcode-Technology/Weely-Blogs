"use client";

import { useAdminLang } from "@/components/admin/lang";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  const { copy } = useAdminLang();
  return (
    <div className="rounded-2xl border border-line bg-card px-6 py-16 text-center">
      <h1 className="font-serif text-3xl leading-snug text-primary">{copy.panelError}</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
      >
        {copy.tryAgain}
      </button>
    </div>
  );
}
