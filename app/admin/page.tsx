import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminContext } from "../../lib/supabase/admin";
import AdminSignOut from "./AdminSignOut";
import VKPublishButton from "./VKPublishButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const context = await getAdminContext();
  if (!context.configured) redirect("/admin/login");
  if (!context.userId) redirect("/admin/login");
  if (!context.isAdmin || !context.supabase) {
    return (
      <main className="min-h-screen bg-page px-5 py-16">
        <div className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-white p-7">
          <h1 className="text-2xl font-extrabold text-ink-900">Нет доступа к редакции</h1>
          <p className="mt-2 text-sm leading-6 text-muted-500">Аккаунт авторизован, но не найден в таблице admin_users.</p>
          <div className="mt-5"><AdminSignOut /></div>
        </div>
      </main>
    );
  }

  const { data: articles, error } = await context.supabase
    .from("articles")
    .select("id, slug, title, status, published_at, vk_post_id, vk_published_at, vk_publish_error, updated_at")
    .order("updated_at", { ascending: false });

  return (
    <main className="min-h-screen bg-page px-5 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-sm font-bold text-brand-600 hover:text-brand-700">← На сайт</Link>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-500">Редакция</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 md:text-4xl">Админ-панель</h1>
            <p className="mt-2 text-sm text-muted-500">Статьи, публикации и статус отправки в VK.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/admin/articles/new" className="rounded-xl bg-brand-500 px-4 py-3 text-sm font-extrabold text-white hover:bg-brand-600">+ Новая статья</Link>
            <AdminSignOut />
          </div>
        </header>

        <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-extrabold text-ink-900">Материалы</h2>
          </div>
          {error ? (
            <p className="p-6 text-sm text-rose-700">Не удалось загрузить статьи: {error.message}</p>
          ) : !articles?.length ? (
            <div className="px-6 py-14 text-center">
              <h3 className="text-lg font-extrabold text-ink-900">Пока нет статей</h3>
              <p className="mt-2 text-sm text-muted-500">Создай первую публикацию — она появится здесь в виде черновика.</p>
              <Link href="/admin/articles/new" className="mt-5 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">Создать статью</Link>
            </div>
          ) : (
            <div className="divide-y divide-line">
              {articles.map((article) => (
                <div key={article.id} className="flex flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${article.status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {article.status === "published" ? "На сайте" : "Черновик"}
                      </span>
                      <span className="text-xs text-muted-400">{article.vk_post_id ? "VK опубликован" : article.vk_publish_error ? "Ошибка VK" : "VK не опубликован"}</span>
                    </div>
                    <h3 className="mt-2 truncate text-base font-extrabold text-ink-900">{article.title}</h3>
                    <p className="mt-1 text-xs text-muted-500">/{article.slug} · обновлено {new Date(article.updated_at).toLocaleDateString("ru-RU")}</p>
                    {article.vk_publish_error && <p className="mt-1 text-xs text-rose-600">VK: {article.vk_publish_error}</p>}
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link href={`/admin/articles/${article.id}/edit`} className="rounded-lg border border-line px-3 py-2 text-sm font-bold text-ink-700 hover:bg-slate-50">Редактировать</Link>
                    {article.status === "published" && <VKPublishButton articleId={article.id} alreadyPublished={Boolean(article.vk_post_id)} />}
                    {article.status === "published" && <Link href={`/blog/${article.slug}`} target="_blank" className="rounded-lg border border-line px-3 py-2 text-sm font-bold text-brand-600 hover:bg-brand-50">Открыть</Link>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
