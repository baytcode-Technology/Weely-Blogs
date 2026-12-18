import type { ReactNode } from "react";
import { parseArticle, type ArticleBlock } from "@/lib/format";

const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(linkPattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const href = match[2] ?? match[3];
    const label = match[1] ?? match[3];
    nodes.push(
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4"
      >
        {label}
      </a>,
    );
    key += 1;
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function isArabic(text: string) {
  const arabic = (text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
  const malayalam = (text.match(/[\u0D00-\u0D7F]/g) || []).length;
  return arabic > 8 && arabic > malayalam;
}

function Block({ block, index }: { block: ArticleBlock; index: number }) {
  if (block.type === "rule") return <hr className="my-10 border-line" />;
  if (block.type === "heading" && block.level === 2) {
    return (
      <h2 id={`section-${index}`} className="mt-12 mb-4 scroll-mt-28 font-serif text-2xl leading-snug text-primary">
        {block.text}
      </h2>
    );
  }
  if (block.type === "heading") {
    return <h3 className="mt-8 mb-3 font-serif text-xl leading-snug text-ink">{block.text}</h3>;
  }
  if (block.type === "byline") {
    return <p className="mb-5 text-sm font-semibold text-primary">{block.text}</p>;
  }
  if (block.type === "list") {
    return (
      <ul className="mb-5 list-disc space-y-2 ps-5 text-[17px] leading-8 text-ink marker:text-secondary">
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote className="my-8 border-l-2 border-secondary bg-secondary-soft px-6 py-5">
        <p className="font-serif text-xl leading-8 text-ink italic">“{block.lead}”</p>
        {block.rest ? <p className="mt-3 text-base leading-8 text-ink">{renderInline(block.rest)}</p> : null}
      </blockquote>
    );
  }
  if (isArabic(block.text)) {
    return (
      <p dir="rtl" lang="ar" className="mb-5 font-arabic text-xl leading-[2.4] text-ink">
        {renderInline(block.text)}
      </p>
    );
  }
  return <p className="mb-5 text-[17px] leading-8 break-words text-ink">{renderInline(block.text)}</p>;
}

export function ArticleBody({ content }: { content: string }) {
  const blocks = parseArticle(content);
  const contents = blocks.flatMap((block, index) =>
    block.type === "heading" && block.level === 2 ? [{ index, text: block.text }] : [],
  );
  return (
    <div className="mt-8">
      {contents.length > 1 ? (
        <nav aria-label="ഉള്ളടക്കം" className="mb-8 rounded-2xl border border-line bg-card px-5 py-4">
          <p className="text-sm font-semibold text-secondary">ഉള്ളടക്കം</p>
          <ol className="mt-3 space-y-2">
            {contents.map((item) => (
              <li key={item.index}>
                <a
                  href={`#section-${item.index}`}
                  className="text-[15px] leading-7 text-primary underline decoration-secondary/70 underline-offset-4"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      {blocks.map((block, index) => (
        <Block key={index} block={block} index={index} />
      ))}
    </div>
  );
}
