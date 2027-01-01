import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const starterSlugs = [
  "kak-proverit-avtomobil-s-probegom-pered-pokupkoy",
  "kak-pravilno-provesti-test-drayv-avtomobilya",
  "kak-vybrat-semeynyy-avtomobil",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://avtoblog.layero.app").replace(/\/$/, "");

  const lastModified = new Date("2027-01-01T00:00:00.000Z");
  const entries: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    ...starterSlugs.map((slug) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !publishableKey) return entries;

  const supabase = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data } = await supabase
    .from("articles")
    .select("slug, updated_at")
    .eq("status", "published");

  const knownUrls = new Set(entries.map((entry) => entry.url));
  for (const article of data ?? []) {
    const url = `${siteUrl}/blog/${article.slug}`;
    if (knownUrls.has(url)) continue;
    entries.push({
      url,
      lastModified: article.updated_at ? new Date(article.updated_at) : lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  return entries;
}
