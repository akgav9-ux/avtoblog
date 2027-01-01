import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticles } from "../../lib/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Блог об автомобилях",
  description: "Практические материалы АвтоБлога о выборе, покупке, проверке и эксплуатации автомобилей.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const articles = await getPublishedArticles();

  return (
    <main className="min-h-screen bg-page">
      <div className="mx-auto w-full max-w-[1120px] px-6 py-12 md:py-16">
        <Link href="/" className="text-sm font-bold text-brand-600 hover:text-brand-700">← На главную</Link>
        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-500">Журнал АвтоБлога</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 md:text-5xl">Статьи и полезные материалы</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-500">
          Понятные инструкции о выборе автомобиля, проверке перед покупкой и повседневной эксплуатации.
        </p>
        {articles.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {articles.map((article) => (
              <article key={article.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <Link href={`/blog/${article.slug}`} className="group block">
                  <div className="h-52 overflow-hidden bg-slate-100">
                    {article.cover_image_url ? (
                      <img src={article.cover_image_url} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
                        <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-600">{article.category}</span>
                        <span className="text-2xl font-black tracking-tight text-slate-700">АвтоБлог</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-extrabold text-brand-600">{article.category}</span>
                    <h2 className="mt-3 text-xl font-extrabold leading-snug text-ink-900 group-hover:text-brand-600">{article.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-500">{article.excerpt}</p>
                    <span className="mt-5 inline-flex text-sm font-extrabold text-brand-600">Читать материал →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
            <h2 className="text-xl font-extrabold text-ink-900">Первые публикации скоро появятся</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-500">
              Новые статьи будут появляться здесь после публикации через админ-панель.
            </p>
            <Link href="/" className="mt-5 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">Вернуться на главную</Link>
          </div>
        )}
      </div>
    </main>
  );
}
