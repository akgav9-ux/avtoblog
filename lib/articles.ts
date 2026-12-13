import { createSupabaseServerClient } from "./supabase/server";

export type PublishedArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_image_url: string | null;
  content_md: string;
  published_at: string | null;
  updated_at: string;
};

export async function getPublishedArticles(): Promise<PublishedArticle[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("articles")
    .select("id, slug, title, excerpt, category, cover_image_url, content_md, published_at, updated_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return data as PublishedArticle[];
}

export async function getPublishedArticleBySlug(slug: string): Promise<PublishedArticle | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("articles")
    .select("id, slug, title, excerpt, category, cover_image_url, content_md, published_at, updated_at")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error || !data) return null;
  return data as PublishedArticle;
}
