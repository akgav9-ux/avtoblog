import { useState } from "react";
import { ArrowRight, Heart, MapPin } from "lucide-react";
import type { Dealer } from "../data";

export function HeartButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      aria-label={liked ? "Убрать из избранного" : "В избранное"}
      aria-pressed={liked}
      onClick={() => setLiked((value) => !value)}
      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105"
    >
      <Heart size={17} className={liked ? "fill-rose-500 text-rose-500" : "text-slate-400"} />
    </button>
  );
}

export default function DealerCard({ dealer }: { dealer: Dealer }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_12px_rgba(23,64,128,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(23,64,128,0.12)]">
      <div className="relative h-[150px]">
        <img src={dealer.img} alt="" className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink-700 shadow">
          Пример карточки
        </span>
        <HeartButton />
      </div>

      <div className="p-4">
        <h3 className="text-[17px] font-extrabold text-ink-900">{dealer.name}</h3>
        <div className="mt-2 flex items-center gap-1.5 text-[13px] text-muted-500">
          <MapPin size={14} className="shrink-0 text-brand-500" />
          <span>{dealer.address}</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3 text-xs font-semibold text-muted-400">
          <span>{dealer.brand}</span>
          <span>{dealer.city}</span>
        </div>
        <div className="mt-4 flex justify-center">
          <span className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-slate-100 px-6 text-[13px] font-bold text-muted-500">
            Информация появится позже <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </article>
  );
}