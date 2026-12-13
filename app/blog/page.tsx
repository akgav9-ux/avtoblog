import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";

export const metadata: Metadata = {
  title: "Блог об автомобилях",
  description: "Редакционные материалы АвтоБлога о выборе, покупке и эксплуатации автомобилей.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-page">
      <div className="mx-auto w-full max-w-[1120px] px-6 py-12 md:py-16">
        <Link href="/" className="text-sm font-bold text-brand-600 hover:text-brand-700">← На главную</Link>
        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-500">Журнал АвтоБлога</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 md:text-5xl">Статьи и полезные материалы</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-500">
          Здесь будут выходить авторские материалы об автомобилях. Публикуем только подготовленные и проверенные статьи.
        </p>
        {articles.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {articles.map((article) => (
              <article key={article.slug} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <Link href={`/blog/${article.slug}`} className="group block">
                  <div className="h-52 overflow-hidden bg-slate-100">
                    <img src={article.image} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs font-bold text-brand-600">
                      <span>{article.category}</span><span className="text-muted-400">· {article.readingTime}</span>
                    </div>
                    <h2 className="mt-3 text-xl font-extrabold leading-snug text-ink-900 group-hover:text-brand-600">{article.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-500">{article.description}</p>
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
              Сейчас редакция готовит материалы. Временные демонстрационные статьи не показываем.
            </p>
            <Link href="/" className="mt-5 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">Вернуться на главную</Link>
          </div>
        )}
      </div>
    </main>
  );
}
