"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useAdminLang } from "@/components/admin/lang";
import { removeConfirm, translateAdminMessage } from "@/lib/admin-copy";
import { cn } from "@/lib/format";
import type { ActionState } from "@/lib/types";

export function AdminHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="mb-6">
      <h1 className="font-serif text-4xl leading-snug text-ink">{title}</h1>
      <p className="mt-2 text-muted">{subtitle}</p>
    </header>
  );
}

export function FormCard({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-line bg-card p-6">{children}</div>;
}

export function Label({ children, htmlFor }: { children: ReactNode; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      {children}
    </label>
  );
}

export const fieldClass =
  "mt-2 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary";

export function TextField({
  label,
  name,
  defaultValue = "",
  multiline = false,
  required = false,
  type = "text",
  rows = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  multiline?: boolean;
  required?: boolean;
  type?: string;
  rows?: number;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      {multiline ? (
        <textarea id={name} name={name} required={required} rows={rows} defaultValue={defaultValue} className={fieldClass} />
      ) : (
        <input id={name} name={name} type={type} required={required} defaultValue={defaultValue} className={fieldClass} />
      )}
    </div>
  );
}

export function FormMessage({ state }: { state: ActionState }) {
  const { lang } = useAdminLang();
  if (!state.message) return null;
  return (
    <p className={cn("text-sm", state.ok ? "text-success" : "text-primary")}>
      {translateAdminMessage(lang, state.message)}
    </p>
  );
}

export function SaveButton({ pending, label }: { pending: boolean; label: string }) {
  const { copy } = useAdminLang();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-70"
    >
      {pending ? copy.saving : label}
    </button>
  );
}

export function Sheen({ pending }: { pending: boolean }) {
  if (!pending) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-2xl">
      <div className="skeleton absolute inset-0 opacity-40" />
    </div>
  );
}

export function ImageField({
  current,
  hint,
}: {
  current: string | null;
  hint: string;
}) {
  const { copy } = useAdminLang();
  const [preview, setPreview] = useState(current);
  return (
    <div>
      <input type="hidden" name="current_image" value={current ?? ""} />
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#1d4030]">
        {preview ? (
          // Blob previews and freshly chosen files are not passed through the image optimizer.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0" style={{ backgroundImage: "var(--star-tile)", backgroundSize: "120px" }} />
        )}
      </div>
      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover">
        <span aria-hidden="true">↑</span> {copy.changeImage}
        <input
          type="file"
          name="image"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            setPreview((previous) => {
              if (previous?.startsWith("blob:")) URL.revokeObjectURL(previous);
              return url;
            });
          }}
        />
      </label>
      <p className="mt-2 text-xs text-secondary">{hint}</p>
    </div>
  );
}

export function DataTable({
  caption,
  headers,
  children,
}: {
  caption: string;
  headers: string[];
  children: ReactNode;
}) {
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-card">
      <h2 className="border-b border-line px-5 py-4 font-serif text-2xl leading-snug text-ink">{caption}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-muted">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-5 py-3 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink">{children}</tbody>
        </table>
      </div>
    </section>
  );
}

export function RemoveButton({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => Promise<ActionState>;
}) {
  const { lang, copy } = useAdminLang();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <button
      type="button"
      disabled={pending}
      className="text-sm text-muted hover:text-primary"
      onClick={() => {
        if (!window.confirm(removeConfirm(lang, label))) return;
        setPending(true);
        void onRemove().then((result) => {
          setMessage(translateAdminMessage(lang, result.message));
          setPending(false);
        });
      }}
    >
      {pending ? copy.removing : message || copy.remove}
    </button>
  );
}
