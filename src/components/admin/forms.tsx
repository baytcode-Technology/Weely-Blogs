"use client";

import { useActionState, useState } from "react";
import {
  deleteArticleAction,
  deleteAuthorAction,
  deleteTopicAction,
  saveArticleAction,
  saveAuthorAction,
  saveHeroAction,
  saveTopicAction,
} from "@/app/admin/actions";
import {
  DataTable,
  fieldClass,
  FormCard,
  FormMessage,
  ImageField,
  Label,
  RemoveButton,
  SaveButton,
  Sheen,
  TextField,
} from "@/components/admin/ui";
import { initialActionState } from "@/lib/types";
import type { Author, Blog, Settings, Topic } from "@/lib/types";

export function HeroForm({ settings }: { settings: Settings }) {
  const [state, action, pending] = useActionState(saveHeroAction, initialActionState);
  return (
    <FormCard>
      <form action={action} key={settings.updated_at} className="relative grid items-start gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Sheen pending={pending} />
        <div className="space-y-4">
          <TextField label="Eyebrow" name="hero_eyebrow" defaultValue={settings.hero_eyebrow} required />
          <TextField label="Title" name="hero_title" defaultValue={settings.hero_title} required />
          <TextField label="Subtitle" name="hero_subtitle" defaultValue={settings.hero_subtitle} multiline required />
          <SaveButton pending={pending} label="Save hero" />
          <FormMessage state={state} />
        </div>
        <ImageField current={settings.hero_image_url} hint="Recommended 1600 by 900" />
      </form>
    </FormCard>
  );
}

export function AuthorsForm({ authors }: { authors: Author[] }) {
  const [state, action, pending] = useActionState(saveAuthorAction, initialActionState);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [seenNonce, setSeenNonce] = useState(0);
  const cleared = state.ok && state.nonce !== seenNonce;
  const editing = cleared ? null : (authors.find((author) => author.id === editingId) ?? null);
  return (
    <>
      <FormCard>
        <form action={action} key={cleared ? `saved-${state.nonce}` : `edit-${editing?.id ?? "new"}`} className="relative grid gap-6 lg:grid-cols-[1fr_16rem]">
          <Sheen pending={pending} />
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <div className="space-y-4">
            <TextField label="Name" name="name" defaultValue={editing?.name ?? ""} required />
            <TextField label="Role" name="role" defaultValue={editing?.role ?? ""} required />
            <TextField label="Bio" name="bio" defaultValue={editing?.bio ?? ""} multiline required />
            <SaveButton pending={pending} label={editing ? "Update author" : "Add author"} />
            <FormMessage state={state} />
          </div>
          <ImageField current={editing?.avatar_url ?? null} hint="A square portrait works best." />
        </form>
      </FormCard>
      <DataTable caption="Authors" headers={["Name", "Role", "Topics path", "Actions"]}>
        {authors.map((author) => (
          <tr key={author.id}>
            <td className="px-5 py-3">{author.name}</td>
            <td className="px-5 py-3 text-muted">{author.role}</td>
            <td className="px-5 py-3 text-muted">/authors/{author.slug}</td>
            <td className="px-5 py-3">
              <button type="button" className="mr-4 text-sm font-semibold text-primary" onClick={() => { setSeenNonce(state.nonce); setEditingId(author.id); }}>
                Edit
              </button>
              <RemoveButton label={author.name} onRemove={() => deleteAuthorAction(author.id)} />
            </td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}

export function TopicsForm({ authors, topics }: { authors: Author[]; topics: Topic[] }) {
  const [state, action, pending] = useActionState(saveTopicAction, initialActionState);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [seenNonce, setSeenNonce] = useState(0);
  const cleared = state.ok && state.nonce !== seenNonce;
  const editing = cleared ? null : (topics.find((topic) => topic.id === editingId) ?? null);
  return (
    <>
      <FormCard>
        <form action={action} key={cleared ? `saved-${state.nonce}` : `edit-${editing?.id ?? "new"}`} className="relative space-y-4">
          <Sheen pending={pending} />
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <div>
            <Label htmlFor="author_id">Author</Label>
            <select
              id="author_id"
              name="author_id"
              required
              defaultValue={editing?.author_id ?? authors[0]?.id ?? ""}
              className={fieldClass}
            >
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
          <TextField label="Title" name="title" defaultValue={editing?.title ?? ""} required />
          <TextField label="Description" name="description" defaultValue={editing?.description ?? ""} multiline required />
          <SaveButton pending={pending} label={editing ? "Update topic" : "Add topic"} />
          <FormMessage state={state} />
        </form>
      </FormCard>
      <DataTable caption="Topics" headers={["Title", "Author", "Actions"]}>
        {topics.map((topic) => {
          const author = authors.find((item) => item.id === topic.author_id);
          return (
            <tr key={topic.id}>
              <td className="px-5 py-3">{topic.title}</td>
              <td className="px-5 py-3 text-muted">{author?.name}</td>
              <td className="px-5 py-3">
                <button type="button" className="mr-4 text-sm font-semibold text-primary" onClick={() => { setSeenNonce(state.nonce); setEditingId(topic.id); }}>
                  Edit
                </button>
                <RemoveButton label={topic.title} onRemove={() => deleteTopicAction(topic.id)} />
              </td>
            </tr>
          );
        })}
      </DataTable>
    </>
  );
}

export function ArticlesForm({
  authors,
  topics,
  blogs,
  editingSlug,
}: {
  authors: Author[];
  topics: Topic[];
  blogs: Blog[];
  editingSlug?: string;
}) {
  const [state, action, pending] = useActionState(saveArticleAction, initialActionState);
  const preset = blogs.find((blog) => blog.slug === editingSlug) ?? null;
  const [editingId, setEditingId] = useState<number | null>(preset?.id ?? null);
  const [seenNonce, setSeenNonce] = useState(0);
  const cleared = state.ok && state.nonce !== seenNonce;
  const editing = cleared ? null : (blogs.find((blog) => blog.id === editingId) ?? null);
  const initialTopic = topics.find((topic) => topic.id === editing?.topic_id);
  const [authorId, setAuthorId] = useState(initialTopic?.author_id ?? authors[0]?.id ?? 0);
  const [topicId, setTopicId] = useState(editing?.topic_id ?? topics.find((topic) => topic.author_id === (initialTopic?.author_id ?? authors[0]?.id))?.id ?? 0);
  const available = topics.filter((topic) => topic.author_id === authorId);

  return (
    <>
      <FormCard>
        <form action={action} key={cleared ? `saved-${state.nonce}` : `edit-${editing?.id ?? "new"}`} className="relative grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
          <Sheen pending={pending} />
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="author_id">Author</Label>
                <select
                  id="author_id"
                  value={authorId}
                  className={fieldClass}
                  onChange={(event) => {
                    const nextAuthor = Number(event.target.value);
                    const nextTopics = topics.filter((topic) => topic.author_id === nextAuthor);
                    setAuthorId(nextAuthor);
                    setTopicId(nextTopics[0]?.id ?? 0);
                  }}
                >
                  {authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="topic_id">Topic</Label>
                <select
                  id="topic_id"
                  name="topic_id"
                  required
                  value={topicId}
                  className={fieldClass}
                  onChange={(event) => setTopicId(Number(event.target.value))}
                >
                  {available.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <TextField label="Title" name="title" defaultValue={editing?.title ?? ""} required />
            <TextField label="Excerpt" name="excerpt" defaultValue={editing?.excerpt ?? ""} multiline rows={3} required />
            <TextField label="Category" name="category_label" defaultValue={editing?.category_label ?? "Article"} />
            <TextField
              label="Published"
              name="published_at"
              type="date"
              defaultValue={(editing?.published_at ?? new Date().toISOString()).slice(0, 10)}
              required
            />
            <TextField label="Article" name="content" defaultValue={editing?.content ?? ""} multiline rows={12} required />
            <p className="text-xs text-muted">Start a paragraph with &gt; to turn it into a gold pull quote.</p>
            <SaveButton pending={pending} label={editing ? "Update article" : "Add article"} />
            <FormMessage state={state} />
          </div>
          <ImageField current={editing?.cover_url ?? null} hint="A wide cover, about 1600 by 900." />
        </form>
      </FormCard>
      <DataTable caption="Articles" headers={["Title", "Topic", "Date", "Actions"]}>
        {blogs
          .slice()
          .sort((a, b) => b.published_at.localeCompare(a.published_at))
          .map((blog) => {
            const topic = topics.find((item) => item.id === blog.topic_id);
            return (
              <tr key={blog.id}>
                <td className="px-5 py-3">{blog.title}</td>
                <td className="px-5 py-3 text-muted">{topic?.title}</td>
                <td className="px-5 py-3 text-muted">{blog.published_at.slice(0, 10)}</td>
                <td className="px-5 py-3">
                  <button type="button" className="mr-4 text-sm font-semibold text-primary" onClick={() => {
                    const nextTopic = topics.find((item) => item.id === blog.topic_id);
                    setSeenNonce(state.nonce);
                    setEditingId(blog.id);
                    setAuthorId(nextTopic?.author_id ?? authors[0]?.id ?? 0);
                    setTopicId(blog.topic_id);
                  }}>
                    Edit
                  </button>
                  <RemoveButton label={blog.title} onRemove={() => deleteArticleAction(blog.id)} />
                </td>
              </tr>
            );
          })}
      </DataTable>
    </>
  );
}
