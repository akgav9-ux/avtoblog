import Link from "next/link";
import { ArrowRight, BookOpen, MapPin } from "lucide-react";
import { blogPost, regions } from "../data";

export default function Sidebar({ onPickRegion }: { onPickRegion: (region: string) => void }) {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-[92px]">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_rgba(23,64,128,0.06)]">
        <div className="flex items-center gap-2">
          <MapPin size={19} className="text-brand-500" />
          <h3 className="text-[17px] font-extrabold text-ink-900">Регионы России</h3>
        </div>

        <ul className="mt-3">
          {regions.map((region) => (
            <li key={region.name}>
              <button
                type="button"
                onClick={() => onPickRegion(region.name)}
                className="flex w-full items-center justify-between py-[7px] text-left text-[14px] transition hover:text-brand-600"
              >
                <span className="font-semibold text-ink-700">{region.name}</span>
                <ArrowRight size={14} className="text-muted-400" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_rgba(23,64,128,0.06)]">
        <div className="flex items-center gap-2">
          <BookOpen size={19} className="text-brand-500" />
          <h3 className="text-[17px] font-extrabold text-ink-900">Читать в блоге</h3>
        </div>

        <Link href={`/blog/${blogPost.slug}`} className="group mt-4 flex items-center gap-3.5">
          <img
            src={blogPost.img}
            alt=""
            className="h-[72px] w-[92px] shrink-0 rounded-xl object-cover"
            loading="lazy"
          />
          <div className="min-w-0">
            <h4 className="text-[14px] font-extrabold leading-snug text-ink-900 transition group-hover:text-brand-600">
              {blogPost.title}
            </h4>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-brand-500">
              Смотреть материалы <ArrowRight size={13} />
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}