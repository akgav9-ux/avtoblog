import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleBySlug } from "../../../lib/articles";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) return { title: "Материал не найден" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: article.cover_image_url ? [{ url: article.cover_image_url, width: 1200, height: 750, alt: article.title }] : [],
      publishedTime: article.published_at ?? undefined,
    },
  };
}

function ArticleContent({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) return <h3 key={index} className="pt-3 text-xl font-extrabold text-ink-900">{block.slice(4)}</h3>;
        if (block.startsWith("## ")) return <h2 key={index} className="pt-4 text-2xl font-extrabold text-ink-900">{block.slice(3)}</h2>;
        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return <ul key={index} className="list-disc space-y-2 pl-6 text-[16px] leading-8 text-ink-700">{lines.map((line, itemIndex) => <li key={itemIndex}>{line.slice(2)}</li>)}</ul>;
        }
        return <p key={index} className="whitespace-pre-line text-[16px] leading-8 text-ink-700">{block}</p>;
      })}
    </div>
  );
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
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
          <span className="text-xs font-extrabold uppercase tracking-wide text-brand-600">{article.category}</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink-900 md:text-5xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted-500">{article.excerpt}</p>
        </header>
        {article.cover_image_url && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-slate-100">
            <img src={article.cover_image_url} alt={article.title} className="max-h-[480px] w-full object-cover" fetchPriority="high" />
          </div>
        )}
        <div className="mx-auto mt-10 max-w-[760px]">
          <ArticleContent content={article.content_md} />
          <div className="mt-12 border-t border-line pt-7">
            <p className="text-sm leading-6 text-muted-500">Материал носит информационный характер. Проверяйте характеристики и состояние конкретного автомобиля перед покупкой.</p>
            <Link href="/blog" className="mt-6 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">Все материалы блога</Link>
          </div>
        </div>
      </article>
    </main>
  );
}
