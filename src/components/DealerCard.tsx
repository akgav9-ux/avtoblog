import { useState } from "react";
import { ArrowRight, BadgeCheck, Heart, MapPin, Phone, Star } from "lucide-react";
import type { Dealer } from "../data";

export function HeartButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      aria-label="В избранное"
      onClick={() => setLiked((v) => !v)}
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
        <img src={dealer.img} alt={dealer.name} className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
          <BadgeCheck size={13} strokeWidth={2.6} />
          Официальный дилер
        </span>
        <HeartButton />
      </div>

      <div className="p-4">
        <h3 className="text-[17px] font-extrabold text-ink-900">{dealer.name}</h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-[13px]">
          <Star size={15} className="fill-amber-400 text-amber-400" />
          <span className="font-extrabold text-ink-900">{dealer.rating}</span>
          <span className="text-muted-500">({dealer.reviews})</span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-[13px] text-muted-500">
          <MapPin size={14} className="shrink-0 text-brand-500" />
          <span className="truncate">{dealer.address}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-500">
          <Phone size={14} className="shrink-0 text-brand-500" />
          <a href={`tel:${dealer.phone.replace(/[^+\d]/g, "")}`} className="transition hover:text-brand-600">
            {dealer.phone}
          </a>
        </div>

        <div className="mt-4 flex justify-center">
          <button className="flex h-10 items-center gap-1.5 rounded-[10px] bg-brand-500 px-6 text-[14px] font-extrabold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-600">
            Подробнее <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
