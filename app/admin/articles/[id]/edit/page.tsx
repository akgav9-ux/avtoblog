import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAdminContext } from "../../../../../lib/supabase/admin";
import ArticleEditor from "../../ArticleEditor";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const context = await getAdminContext();
  if (!context.configured || !context.userId) redirect("/admin/login");
  if (!context.isAdmin || !context.supabase) redirect("/admin");

  const { data: article } = await context.supabase
    .from("articles")
    .select("id, title, slug, excerpt, category, cover_image_url, content_md, status, vk_post_id")
    .eq("id", id)
    .maybeSingle();

  if (!article) notFound();

  return (
    <main className="min-h-screen bg-page px-5 py-10 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/admin" className="text-sm font-bold text-brand-600 hover:text-brand-700">← К списку статей</Link>
        <h1 className="mt-6 text-3xl font-extrabold text-ink-900">Редактирование статьи</h1>
        <p className="mt-2 text-sm text-muted-500">Изменения сохраняются в базе данных. Можно отправить анонс в VK сразу при публикации или отдельно из списка материалов.</p>
        <ArticleEditor initial={article as {
          id: string; title: string; slug: string; excerpt: string; category: string;
          cover_image_url: string | null; content_md: string; status: "draft" | "published"; vk_post_id: number | null;
        }} />
      </div>
    </main>
  );
}
