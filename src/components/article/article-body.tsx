import { parseArticle } from "@/lib/format";

export function ArticleBody({ content }: { content: string }) {
  const blocks = parseArticle(content);
  return (
    <div className="mt-8">
      {blocks.map((block, index) =>
        block.type === "quote" ? (
          <blockquote key={index} className="my-8 border-l-2 border-secondary bg-secondary-soft px-6 py-5">
            <p className="font-serif text-xl leading-8 text-ink italic">“{block.lead}”</p>
            {block.rest ? <p className="mt-3 text-base leading-8 text-ink">{block.rest}</p> : null}
          </blockquote>
        ) : (
          <p key={index} className="mb-5 text-[17px] leading-8 text-ink">
            {block.text}
          </p>
        ),
      )}
    </div>
  );
}
