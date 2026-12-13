import { ArrowRight, BookOpen, CalendarDays, Eye, MapPin } from "lucide-react";
import { blogPost, regions } from "../data";

export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-[92px]">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_rgba(23,64,128,0.06)]">
        <div className="flex items-center gap-2">
          <MapPin size={19} className="text-brand-500" />
          <h3 className="text-[17px] font-extrabold text-ink-900">Регионы России</h3>
        </div>

        <ul className="mt-3">
          {regions.map((r) => (
            <li key={r.name}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center justify-between py-[7px] text-[14px] transition hover:text-brand-600"
              >
                <span className="font-semibold text-ink-700">{r.name}</span>
                <span className="text-muted-400">{r.count}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-3 border-t border-line pt-3 text-center">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-1 text-[14px] font-extrabold text-brand-500 transition hover:text-brand-600"
          >
            Все регионы <ArrowRight size={15} strokeWidth={2.5} />
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_rgba(23,64,128,0.06)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen size={19} className="text-brand-500" />
            <h3 className="text-[17px] font-extrabold text-ink-900">Читать в блоге</h3>
          </div>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex shrink-0 items-center gap-1 text-[13px] font-extrabold text-brand-500 transition hover:text-brand-600"
          >
            Все статьи <ArrowRight size={14} strokeWidth={2.5} />
          </a>
        </div>

        <a href="#" onClick={(e) => e.preventDefault()} className="group mt-4 flex items-center gap-3.5">
          <img
            src={blogPost.img}
            alt={blogPost.title}
            className="h-[72px] w-[92px] shrink-0 rounded-xl object-cover"
            loading="lazy"
          />
          <div className="min-w-0">
            <h4 className="text-[14px] font-extrabold leading-snug text-ink-900 transition group-hover:text-brand-600">
              {blogPost.title}
            </h4>
            <div className="mt-1.5 flex items-center gap-3 text-[12px] text-muted-400">
              <span className="flex items-center gap-1">
                <CalendarDays size={13} />
                {blogPost.date}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={13} />
                {blogPost.views}
              </span>
            </div>
          </div>
        </a>
      </div>
    </aside>
  );
}
