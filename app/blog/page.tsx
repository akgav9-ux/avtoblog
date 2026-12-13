import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";

export const metadata: Metadata = {
  title: "Полезные материалы об автомобилях",
  description:
    "Практические руководства по выбору, покупке, проверке и эксплуатации автомобиля.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-page">
      <div className="mx-auto w-full max-w-[1120px] px-6 py-12 md:py-16">
        <Link href="/" className="text-sm font-bold text-brand-600 hover:text-brand-700">← На главную</Link>
        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-500">Журнал АвтоБлога</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 md:text-5xl">
          Полезные материалы об автомобилях
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-500">
          Спокойные и понятные инструкции для тех, кто выбирает автомобиль, готовится к покупке или хочет увереннее обслуживать свою машину.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {articles.map((article) => (
            <article key={article.slug} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <Link href={`/blog/${article.slug}`} className="group block">
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img src={article.image} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs font-bold text-brand-600">
                    <span>{article.category}</span>
                    <span className="text-muted-400">· {article.readingTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold leading-snug text-ink-900 group-hover:text-brand-600">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted-500">{article.description}</p>
                  <span className="mt-5 inline-flex text-sm font-extrabold text-brand-600">Читать материал →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
