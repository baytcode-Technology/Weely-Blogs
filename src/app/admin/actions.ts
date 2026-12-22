"use server";

import { cookies } from "next/headers";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ADMIN_LANG_COOKIE, parseAdminLang, type AdminLang } from "@/lib/admin-copy";
import {
  deleteAuthor,
  deleteBlog,
  deleteTopic,
  saveAuthor,
  saveBlog,
  saveSettings,
  saveTopic,
  saveUpload,
} from "@/lib/mutations";
import { hasPublicSupabase, readAdminRole } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";

function refreshContent() {
  updateTag("authors");
  updateTag("topics");
  updateTag("blogs");
  updateTag("settings");
}

async function requireAdmin() {
  if (!hasPublicSupabase()) {
    if (process.env.NODE_ENV === "development") return;
    throw new Error("Connect Supabase before saving.");
  }
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (readAdminRole(data?.claims) !== "admin") {
    throw new Error("You need to sign in as an admin.");
  }
}

async function uploaded(formData: FormData, folder: "heroes" | "avatars" | "covers") {
  const current = String(formData.get("current_image") ?? "").trim();
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) return saveUpload(file, folder);
  return current || null;
}

function failure(error: unknown, fallback: string): ActionState {
  return { ok: false, message: error instanceof Error ? error.message : fallback, nonce: Date.now() };
}

function success(message: string): ActionState {
  return { ok: true, message, nonce: Date.now() };
}

export async function signInAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!hasPublicSupabase()) {
    return { ok: false, message: "Add the Supabase URL and publishable key before signing in.", nonce: Date.now() };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { ok: false, message: "Those details were not recognised.", nonce: Date.now() };
  const { data } = await supabase.auth.getClaims();
  if (readAdminRole(data?.claims) !== "admin") {
    await supabase.auth.signOut();
    return { ok: false, message: "This account is not an admin.", nonce: Date.now() };
  }
  redirect("/admin");
}

export async function setAdminLangAction(lang: AdminLang) {
  const store = await cookies();
  store.set(ADMIN_LANG_COOKIE, parseAdminLang(lang), {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}

export async function signOutAction() {
  if (hasPublicSupabase()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function saveHeroAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    await saveSettings({
      hero_eyebrow: String(formData.get("hero_eyebrow") ?? ""),
      hero_title: String(formData.get("hero_title") ?? ""),
      hero_subtitle: String(formData.get("hero_subtitle") ?? ""),
      hero_image_url: await uploaded(formData, "heroes"),
    });
    refreshContent();
    return success("Hero saved.");
  } catch (error) {
    return failure(error, "The hero could not be saved.");
  }
}

export async function saveAuthorAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const id = Number(formData.get("id") || 0);
    await saveAuthor({
      id: id || undefined,
      name: String(formData.get("name") ?? ""),
      role: String(formData.get("role") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      avatar_url: await uploaded(formData, "avatars"),
    });
    refreshContent();
    return success("Author saved.");
  } catch (error) {
    return failure(error, "The author could not be saved.");
  }
}

export async function deleteAuthorAction(id: number): Promise<ActionState> {
  try {
    await requireAdmin();
    await deleteAuthor(id);
    refreshContent();
    return success("Author removed.");
  } catch (error) {
    return failure(error, "The author could not be removed.");
  }
}

export async function saveTopicAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const id = Number(formData.get("id") || 0);
    await saveTopic({
      id: id || undefined,
      author_id: Number(formData.get("author_id") || 0),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
    });
    refreshContent();
    return success("Topic saved.");
  } catch (error) {
    return failure(error, "The topic could not be saved.");
  }
}

export async function deleteTopicAction(id: number): Promise<ActionState> {
  try {
    await requireAdmin();
    await deleteTopic(id);
    refreshContent();
    return success("Topic removed.");
  } catch (error) {
    return failure(error, "The topic could not be removed.");
  }
}

export async function saveArticleAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const id = Number(formData.get("id") || 0);
    const day = String(formData.get("published_at") ?? "");
    const published_at = /^\d{4}-\d{2}-\d{2}$/.test(day)
      ? `${day}T08:00:00.000Z`
      : new Date().toISOString();
    await saveBlog({
      id: id || undefined,
      topic_id: Number(formData.get("topic_id") || 0),
      title: String(formData.get("title") ?? ""),
      excerpt: String(formData.get("excerpt") ?? ""),
      content: String(formData.get("content") ?? ""),
      category_label: String(formData.get("category_label") ?? ""),
      cover_url: await uploaded(formData, "covers"),
      published_at,
    });
    refreshContent();
    return success("Article saved.");
  } catch (error) {
    return failure(error, "The article could not be saved.");
  }
}

export async function deleteArticleAction(id: number): Promise<ActionState> {
  try {
    await requireAdmin();
    await deleteBlog(id);
    refreshContent();
    return success("Article removed.");
  } catch (error) {
    return failure(error, "The article could not be removed.");
  }
}
