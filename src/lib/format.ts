export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function readingMinutes(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function slugify(value: string) {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "item";
}

export function uniqueSlug(base: string, taken: string[]) {
  let slug = slugify(base);
  let n = 2;
  while (taken.includes(slug)) {
    slug = `${slugify(base)}-${n}`;
    n += 1;
  }
  return slug;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((part) => part && part[0] === part[0]?.toUpperCase())
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "quote"; lead: string; rest: string };

export function parseArticle(content: string): ArticleBlock[] {
  return content
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n");
      if (lines.every((line) => line.trim().startsWith(">"))) {
        const text = lines
          .map((line) => line.trim().replace(/^>\s?/, ""))
          .join(" ")
          .trim();
        const pieces = text.split(/(?<=\.)\s+/);
        return {
          type: "quote" as const,
          lead: pieces[0] ?? text,
          rest: pieces.slice(1).join(" "),
        };
      }
      return { type: "paragraph" as const, text: block.replace(/\s*\n\s*/g, " ").trim() };
    });
}
