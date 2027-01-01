import { ArrowRight, MapPin } from "lucide-react";
import { regions } from "../data";

export default function Sidebar({ onPickRegion }: { onPickRegion: (region: string) => void }) {
  return (
    <aside className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_rgba(23,64,128,0.06)] lg:sticky lg:top-[92px]">
      <div className="flex items-center gap-2">
        <MapPin size={19} className="text-brand-500" />
        <h3 className="text-[17px] font-extrabold text-ink-900">Регионы России</h3>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-500">Выберите субъект РФ, чтобы подставить его в поиск.</p>
      <ul className="mt-3 max-h-[430px] overflow-y-auto pr-1">
        {regions.map((region) => (
          <li key={region.name}>
            <button
              type="button"
              onClick={() => onPickRegion(region.name)}
              className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-[7px] text-left text-[13px] transition hover:bg-brand-50 hover:text-brand-600"
            >
              <span className="font-semibold text-ink-700">{region.name}</span>
              <ArrowRight size={14} className="shrink-0 text-muted-400" />
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
