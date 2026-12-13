import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Материал не найден" };

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      images: [{ url: article.image, width: 1200, height: 750, alt: article.title }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <main className="min-h-screen bg-page">
      <article className="mx-auto w-full max-w-[900px] px-6 py-10 md:py-14">
        <nav aria-label="Хлебные крошки" className="text-sm font-semibold text-muted-500">
          <Link href="/" className="hover:text-brand-600">Главная</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-brand-600">Блог</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-700">{article.category}</span>
        </nav>

        <header className="mt-8">
          <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-wide text-brand-600">
            <span>{article.category}</span>
            <span className="text-muted-400">· {article.readingTime} чтения</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink-900 md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-500">{article.description}</p>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl bg-slate-100">
          <img src={article.image} alt={article.title} className="max-h-[480px] w-full object-cover" fetchPriority="high" />
        </div>

        <div className="mx-auto mt-10 max-w-[760px]">
          {article.sections.map((section) => (
            <section key={section.heading} className="mb-9">
              <h2 className="text-2xl font-extrabold leading-tight text-ink-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-4 text-[16px] leading-8 text-ink-700">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-[16px] leading-7 text-ink-700">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
          <div className="mt-12 border-t border-line pt-7">
            <p className="text-sm leading-6 text-muted-500">
              Материал носит информационный характер. При осмотре и покупке автомобиля учитывайте его конкретное состояние, документы и рекомендации профильных специалистов.
            </p>
            <Link href="/blog" className="mt-6 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">
              Все материалы блога
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
