"use client";

import { useState } from "react";
import { fieldClass, Label } from "@/components/admin/ui";
import { readEdition, writeEdition, type EditionSection } from "@/lib/format";

const emptySection = (): EditionSection => ({ title: "", byline: "", body: "" });

function insert(body: string, snippet: string) {
  const base = body.trim();
  return base ? `${base}\n\n${snippet}` : snippet;
}

export function ArticleComposer({ content }: { content: string }) {
  const initial = readEdition(content);
  const [intro, setIntro] = useState(initial.intro);
  const [sections, setSections] = useState(initial.sections);
  const contents = sections.map((section) => section.title.trim()).filter(Boolean);

  function update(index: number, patch: Partial<EditionSection>) {
    setSections((current) => current.map((section, item) => (item === index ? { ...section, ...patch } : section)));
  }

  function move(index: number, direction: -1 | 1) {
    setSections((current) => {
      const next = index + direction;
      if (next < 0 || next >= current.length) return current;
      const copy = [...current];
      const [item] = copy.splice(index, 1);
      copy.splice(next, 0, item);
      return copy;
    });
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name="content" value={writeEdition(intro, sections)} />
      <div>
        <Label htmlFor="edition-intro">Opening line</Label>
        <textarea
          id="edition-intro"
          rows={2}
          value={intro}
          onChange={(event) => setIntro(event.target.value)}
          placeholder="Optional date or greeting before the sections."
          className={fieldClass}
        />
      </div>
      <div className="rounded-xl border border-line bg-secondary-soft px-4 py-3">
        <p className="text-sm font-semibold text-primary">ഉള്ളടക്കം</p>
        {contents.length ? (
          <ol className="mt-2 space-y-1 text-sm leading-6 text-ink">
            {contents.map((title, index) => (
              <li key={`${title}-${index}`}>{title}</li>
            ))}
          </ol>
        ) : (
          <p className="mt-1 text-sm text-muted">Add a section title and it appears here, then on the article page.</p>
        )}
      </div>
      {sections.map((section, index) => (
        <fieldset key={index} className="space-y-3 rounded-xl border border-line p-4">
          <legend className="px-1 text-sm font-semibold text-ink">Section {index + 1}</legend>
          <div>
            <Label htmlFor={`section-title-${index}`}>Section title</Label>
            <input
              id={`section-title-${index}`}
              value={section.title}
              onChange={(event) => update(index, { title: event.target.value })}
              placeholder="This line becomes one ഉള്ളടക്കം item"
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor={`section-byline-${index}`}>Written by</Label>
            <input
              id={`section-byline-${index}`}
              value={section.byline}
              onChange={(event) => update(index, { byline: event.target.value })}
              placeholder="Optional author of this section"
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor={`section-body-${index}`}>Section text</Label>
            <textarea
              id={`section-body-${index}`}
              rows={8}
              value={section.body}
              onChange={(event) => update(index, { body: event.target.value })}
              className={fieldClass}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-primary" onClick={() => update(index, { body: insert(section.body, "### ") })}>
              Subheading
            </button>
            <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-primary" onClick={() => update(index, { body: insert(section.body, "- ") })}>
              List item
            </button>
            <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-primary" onClick={() => update(index, { body: insert(section.body, "---") })}>
              Divider
            </button>
            <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-primary" onClick={() => update(index, { body: insert(section.body, "> ") })}>
              Pull quote
            </button>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <button type="button" className="text-primary disabled:opacity-40" disabled={index === 0} onClick={() => move(index, -1)}>
              Move up
            </button>
            <button type="button" className="text-primary disabled:opacity-40" disabled={index === sections.length - 1} onClick={() => move(index, 1)}>
              Move down
            </button>
            <button
              type="button"
              className="text-muted"
              onClick={() =>
                setSections((current) => (current.length === 1 ? [emptySection()] : current.filter((_, item) => item !== index)))
              }
            >
              Remove
            </button>
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        className="rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary"
        onClick={() => setSections((current) => [...current, emptySection()])}
      >
        Add section
      </button>
    </div>
  );
}
