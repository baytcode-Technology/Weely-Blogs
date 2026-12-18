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
  const parts = name.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  if (first && !/[A-Za-z]/.test(first)) return first;
  return parts
    .filter((part) => part[0] === part[0]?.toUpperCase())
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "byline"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; lead: string; rest: string }
  | { type: "rule" };

function classifyBlock(block: string): ArticleBlock {
  const lines = block.split("\n");
  const heading = lines[0]?.trim() ?? "";
  if (lines.length === 1 && heading === "---") return { type: "rule" };
  if (lines.length === 1 && /^#{2,3}\s/.test(heading)) {
    const level = heading.startsWith("###") ? 3 : 2;
    return { type: "heading", level, text: heading.replace(/^#{2,3}\s+/, "").trim() };
  }
  const byline = heading.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "").trim();
  if (lines.length === 1 && byline !== heading.trim() && byline.length > 0) {
    return { type: "byline", text: byline };
  }
  if (lines.every((line) => /^[-*]\s+/.test(line.trim()))) {
    return {
      type: "list",
      items: lines.map((line) => line.trim().replace(/^[-*]\s+/, "").trim()),
    };
  }
  if (lines.every((line) => line.trim().startsWith(">"))) {
    const text = lines
      .map((line) => line.trim().replace(/^>\s?/, ""))
      .join(" ")
      .trim();
    const pieces = text.split(/(?<=\.)\s+/);
    return { type: "quote", lead: pieces[0] ?? text, rest: pieces.slice(1).join(" ") };
  }
  return { type: "paragraph", text: block.replace(/\s*\n\s*/g, " ").trim() };
}

export type EditionSection = {
  title: string;
  byline: string;
  body: string;
};

export function readEdition(content: string): { intro: string; sections: EditionSection[] } {
  const trimmed = content.trim();
  if (!trimmed) return { intro: "", sections: [{ title: "", byline: "", body: "" }] };
  const parts = trimmed.split(/\n(?=## )/);
  const sections: EditionSection[] = [];
  let intro = "";
  for (const part of parts) {
    if (!part.startsWith("## ")) {
      intro = part.trim();
      continue;
    }
    const [titleLine, ...rest] = part.slice(3).split("\n");
    const body = rest.join("\n").trim();
    const byline = body.match(/^✍️\s*(.+)$/);
    sections.push({
      title: titleLine.trim(),
      byline: byline && !body.includes("\n") ? byline[1].trim() : "",
      body: byline && !body.includes("\n") ? "" : body,
    });
  }
  if (!sections.length) sections.push({ title: "", byline: "", body: trimmed });
  return { intro, sections };
}

export function writeEdition(intro: string, sections: EditionSection[]) {
  const chunks: string[] = [];
  if (intro.trim()) chunks.push(intro.trim());
  for (const section of sections) {
    const title = section.title.trim();
    const byline = section.byline.trim();
    const body = section.body.trim();
    if (!title && !byline && !body) continue;
    const bylineLine = byline ? `✍️ ${byline}` : "";
    if (!title) {
      const plain = [bylineLine, body].filter(Boolean).join("\n\n");
      if (plain) chunks.push(plain);
      continue;
    }
    chunks.push([`## ${title}`, bylineLine, body].filter(Boolean).join("\n\n"));
  }
  return chunks.join("\n\n").trim();
}

export function parseArticle(content: string): ArticleBlock[] {
  const blocks = content.trim().split(/\n{2,}/).filter(Boolean).map(classifyBlock);
  const merged: ArticleBlock[] = [];
  for (const block of blocks) {
    const previous = merged[merged.length - 1];
    if (block.type === "list" && previous?.type === "list") previous.items.push(...block.items);
    else merged.push(block);
  }
  return merged;
}
