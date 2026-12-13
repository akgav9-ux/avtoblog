import Link from "next/link";
import { news } from "../data";

export default function NewsSection() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {news.map((item) => (
        <article
          key={item.slug}
          className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_12px_rgba(23,64,128,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(23,64,128,0.12)]"
        >
          <Link href={`/blog/${item.slug}`} className="group block">
            <div className="h-[140px] overflow-hidden">
              <img src={item.img} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy" />
            </div>
            <div className="p-4">
              <span className="inline-block rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-600">
                {item.category}
              </span>
              <h3 className="mt-2.5 line-clamp-2 text-[15px] font-extrabold leading-snug text-ink-900 transition group-hover:text-brand-600">
                {item.title}
              </h3>
              <span className="mt-3 inline-block text-xs font-bold text-brand-500">Читать материал →</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
