import { CalendarDays, Eye, MessageCircle } from "lucide-react";
import { news } from "../data";
import { HeartButton } from "./DealerCard";

export default function NewsSection() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {news.map((item) => (
        <article
          key={item.title}
          className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_12px_rgba(23,64,128,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(23,64,128,0.12)]"
        >
          <div className="relative h-[140px]">
            <img src={item.img} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
            <HeartButton />
          </div>
          <div className="p-4">
            <span className="inline-block rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-600">
              {item.category}
            </span>
            <h3 className="mt-2.5 line-clamp-2 text-[15px] font-extrabold leading-snug text-ink-900">
              {item.title}
            </h3>
            <div className="mt-3 flex items-center gap-3 text-[12px] font-semibold text-muted-400">
              <span className="flex items-center gap-1">
                <CalendarDays size={13} />
                {item.date}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={13} />
                {item.views}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle size={13} />
                {item.comments}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
