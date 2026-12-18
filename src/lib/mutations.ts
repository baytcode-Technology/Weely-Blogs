import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { uniqueSlug } from "@/lib/format";
import { readLocal, writeLocal } from "@/lib/local-store";
import type { Bundle } from "@/lib/types";
import { createAdminClient } from "@/lib/supabase/admin";
import { hasPublicSupabase, hasServiceRole } from "@/lib/supabase/env";

type AuthorInput = {
  id?: number;
  name: string;
  role: string;
  bio: string;
  avatar_url: string | null;
};

type TopicInput = {
  id?: number;
  author_id: number;
  title: string;
  description: string;
};

type BlogInput = {
  id?: number;
  topic_id: number;
  title: string;
  excerpt: string;
  content: string;
  category_label: string;
  cover_url: string | null;
  published_at: string;
};

type SettingsInput = {
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string | null;
};

function assertWritable() {
  if (hasPublicSupabase() && !hasServiceRole()) {
    throw new Error("Add the service role key before saving.");
  }
  if (!hasPublicSupabase() && process.env.NODE_ENV !== "development") {
    throw new Error("Connect Supabase before saving.");
  }
}

function nextId(rows: Array<{ id: number }>) {
  return rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;
}

async function editLocal(change: (bundle: Bundle) => void) {
  const bundle = await readLocal();
  change(bundle);
  await writeLocal(bundle);
}

export async function saveUpload(file: File, folder: "heroes" | "avatars" | "covers") {
  assertWritable();
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowed.includes(file.type)) {
    throw new Error("Use a JPG, PNG, WEBP, or GIF image.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Images need to be 5 MB or smaller.");
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
  const filename = `${Date.now()}-${safe || "image"}`;

  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    const storagePath = `${folder}/${filename}`;
    const { error } = await admin.storage.from("media").upload(storagePath, bytes, {
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      console.error(error.message);
      throw new Error("The image could not be saved.");
    }
    return admin.storage.from("media").getPublicUrl(storagePath).data.publicUrl;
  }

  const directory = path.join(process.cwd(), "public", "uploads", folder);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), bytes);
  return `/uploads/${folder}/${filename}`;
}

export async function saveAuthor(input: AuthorInput) {
  assertWritable();
  const name = input.name.trim();
  const role = input.role.trim();
  const bio = input.bio.trim();
  if (!name || !role) throw new Error("Name and role are required.");

  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    if (input.id) {
      const { error } = await admin
        .from("authors")
        .update({ name, role, bio, avatar_url: input.avatar_url })
        .eq("id", input.id);
      if (error) throw new Error("The author could not be saved.");
      return;
    }
    const { data, error: readError } = await admin.from("authors").select("slug");
    if (readError) throw new Error("The author could not be saved.");
    const slug = uniqueSlug(name, (data ?? []).map((row) => row.slug as string));
    const { error } = await admin.from("authors").insert({ name, slug, role, bio, avatar_url: input.avatar_url });
    if (error) throw new Error("The author could not be saved.");
    return;
  }

  await editLocal((bundle) => {
    if (input.id) {
      const author = bundle.authors.find((item) => item.id === input.id);
      if (!author) throw new Error("That author was not found.");
      author.name = name;
      author.role = role;
      author.bio = bio;
      author.avatar_url = input.avatar_url;
      return;
    }
    bundle.authors.push({
      id: nextId(bundle.authors),
      name,
      slug: uniqueSlug(name, bundle.authors.map((author) => author.slug)),
      role,
      bio,
      avatar_url: input.avatar_url,
      created_at: new Date().toISOString(),
    });
  });
}

export async function deleteAuthor(id: number) {
  assertWritable();
  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    const { error } = await admin.from("authors").delete().eq("id", id);
    if (error) throw new Error("The author could not be removed.");
    return;
  }
  await editLocal((bundle) => {
    const topicIds = bundle.topics.filter((topic) => topic.author_id === id).map((topic) => topic.id);
    bundle.blogs = bundle.blogs.filter((blog) => !topicIds.includes(blog.topic_id));
    bundle.topics = bundle.topics.filter((topic) => topic.author_id !== id);
    bundle.authors = bundle.authors.filter((author) => author.id !== id);
  });
}

export async function saveTopic(input: TopicInput) {
  assertWritable();
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || !input.author_id) throw new Error("Choose an author and add a title.");

  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    if (input.id) {
      const { error } = await admin
        .from("topics")
        .update({ title, description, author_id: input.author_id })
        .eq("id", input.id);
      if (error) throw new Error("The topic could not be saved.");
      return;
    }
    const { data, error: readError } = await admin
      .from("topics")
      .select("slug")
      .eq("author_id", input.author_id);
    if (readError) throw new Error("The topic could not be saved.");
    const slug = uniqueSlug(title, (data ?? []).map((row) => row.slug as string));
    const { error } = await admin
      .from("topics")
      .insert({ author_id: input.author_id, title, slug, description });
    if (error) throw new Error("The topic could not be saved.");
    return;
  }

  await editLocal((bundle) => {
    if (!bundle.authors.some((author) => author.id === input.author_id)) {
      throw new Error("Choose an author and add a title.");
    }
    if (input.id) {
      const topic = bundle.topics.find((item) => item.id === input.id);
      if (!topic) throw new Error("That topic was not found.");
      const taken = bundle.topics
        .filter((item) => item.author_id === input.author_id && item.id !== topic.id)
        .map((item) => item.slug);
      if (topic.author_id !== input.author_id) topic.slug = uniqueSlug(title, taken);
      topic.author_id = input.author_id;
      topic.title = title;
      topic.description = description;
      return;
    }
    const taken = bundle.topics
      .filter((topic) => topic.author_id === input.author_id)
      .map((topic) => topic.slug);
    bundle.topics.push({
      id: nextId(bundle.topics),
      author_id: input.author_id,
      title,
      slug: uniqueSlug(title, taken),
      description,
      created_at: new Date().toISOString(),
    });
  });
}

export async function deleteTopic(id: number) {
  assertWritable();
  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    const { error } = await admin.from("topics").delete().eq("id", id);
    if (error) throw new Error("The topic could not be removed.");
    return;
  }
  await editLocal((bundle) => {
    bundle.blogs = bundle.blogs.filter((blog) => blog.topic_id !== id);
    bundle.topics = bundle.topics.filter((topic) => topic.id !== id);
  });
}

export async function saveBlog(input: BlogInput) {
  assertWritable();
  const title = input.title.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  const category = input.category_label.trim() || "Article";
  if (!title || !content || !input.topic_id) throw new Error("Title, topic, and article text are required.");

  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    if (input.id) {
      const { error } = await admin
        .from("blogs")
        .update({
          topic_id: input.topic_id,
          title,
          excerpt,
          content,
          category_label: category,
          cover_url: input.cover_url,
          published_at: input.published_at,
        })
        .eq("id", input.id);
      if (error) throw new Error("The article could not be saved.");
      return;
    }
    const { data, error: readError } = await admin.from("blogs").select("slug");
    if (readError) throw new Error("The article could not be saved.");
    const slug = uniqueSlug(title, (data ?? []).map((row) => row.slug as string));
    const { error } = await admin.from("blogs").insert({
      topic_id: input.topic_id,
      title,
      slug,
      excerpt,
      content,
      category_label: category,
      cover_url: input.cover_url,
      published_at: input.published_at,
    });
    if (error) throw new Error("The article could not be saved.");
    return;
  }

  await editLocal((bundle) => {
    if (!bundle.topics.some((topic) => topic.id === input.topic_id)) {
      throw new Error("Title, topic, and article text are required.");
    }
    if (input.id) {
      const blog = bundle.blogs.find((item) => item.id === input.id);
      if (!blog) throw new Error("That article was not found.");
      blog.topic_id = input.topic_id;
      blog.title = title;
      blog.excerpt = excerpt;
      blog.content = content;
      blog.category_label = category;
      blog.cover_url = input.cover_url;
      blog.published_at = input.published_at;
      return;
    }
    const now = new Date().toISOString();
    bundle.blogs.push({
      id: nextId(bundle.blogs),
      topic_id: input.topic_id,
      title,
      slug: uniqueSlug(title, bundle.blogs.map((blog) => blog.slug)),
      excerpt,
      content,
      category_label: category,
      cover_url: input.cover_url,
      published_at: input.published_at,
      created_at: now,
    });
  });
}

export async function deleteBlog(id: number) {
  assertWritable();
  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    const { error } = await admin.from("blogs").delete().eq("id", id);
    if (error) throw new Error("The article could not be removed.");
    return;
  }
  await editLocal((bundle) => {
    bundle.blogs = bundle.blogs.filter((blog) => blog.id !== id);
  });
}

export async function saveSettings(input: SettingsInput) {
  assertWritable();
  const hero_eyebrow = input.hero_eyebrow.trim();
  const hero_title = input.hero_title.trim();
  const hero_subtitle = input.hero_subtitle.trim();
  if (!hero_eyebrow || !hero_title || !hero_subtitle) {
    throw new Error("Eyebrow, title, and subtitle are required.");
  }
  if (hasPublicSupabase()) {
    const admin = createAdminClient();
    const { error } = await admin.from("site_settings").upsert({
      id: 1,
      hero_eyebrow,
      hero_title,
      hero_subtitle,
      hero_image_url: input.hero_image_url,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("The hero could not be saved.");
    return;
  }
  await editLocal((bundle) => {
    bundle.settings = {
      ...bundle.settings,
      hero_eyebrow,
      hero_title,
      hero_subtitle,
      hero_image_url: input.hero_image_url,
      updated_at: new Date().toISOString(),
    };
  });
}
