import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminContext } from "../../../../lib/supabase/admin";
import ArticleEditor from "../ArticleEditor";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const context = await getAdminContext();
  if (!context.configured || !context.userId) redirect("/admin/login");
  if (!context.isAdmin) redirect("/admin");
  return (
    <main className="min-h-screen bg-page px-5 py-10 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/admin" className="text-sm font-bold text-brand-600 hover:text-brand-700">← К списку статей</Link>
        <h1 className="mt-6 text-3xl font-extrabold text-ink-900">Новая статья</h1>
        <p className="mt-2 text-sm text-muted-500">Сначала можно сохранить материал как черновик, а опубликовать позже.</p>
        <ArticleEditor />
      </div>
    </main>
  );
}
