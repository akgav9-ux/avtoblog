import { ArrowRight } from "lucide-react";
import {
  ToyotaIcon,
  BmwIcon,
  MercedesIcon,
  KiaIcon,
  HyundaiIcon,
  VwIcon,
  RenaultIcon,
  AudiIcon,
  LadaIcon,
  SkodaIcon,
} from "./BrandIcons";

const brands = [
  { name: "Toyota", Icon: ToyotaIcon, cls: "h-[15px] w-[23px] text-slate-500" },
  { name: "BMW", Icon: BmwIcon, cls: "h-[20px] w-[20px]" },
  { name: "Mercedes-Benz", Icon: MercedesIcon, cls: "h-[20px] w-[20px] text-slate-700" },
  { name: "Kia", Icon: KiaIcon, cls: "text-slate-700" },
  { name: "Hyundai", Icon: HyundaiIcon, cls: "h-[15px] w-[21px] text-slate-700" },
  { name: "Volkswagen", Icon: VwIcon, cls: "h-[20px] w-[20px] text-slate-700" },
  { name: "Renault", Icon: RenaultIcon, cls: "h-[18px] w-[18px] text-slate-700" },
  { name: "Audi", Icon: AudiIcon, cls: "h-[12px] w-[24px] text-slate-700" },
  { name: "Lada", Icon: LadaIcon, cls: "h-[14px] w-[22px] text-slate-700" },
  { name: "Skoda", Icon: SkodaIcon, cls: "h-[20px] w-[20px] text-slate-700" },
];

export default function BrandsRow({ onPick }: { onPick: (brand: string) => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      {brands.map(({ name, Icon, cls }) => (
        <button
          key={name}
          onClick={() => onPick(name)}
          className="flex h-[44px] items-center gap-2 rounded-full border border-line bg-white px-4 text-[14px] font-bold text-ink-800 shadow-[0_1px_4px_rgba(23,64,128,0.05)] transition hover:border-brand-200 hover:text-brand-600"
        >
          <Icon className={cls} />
          {name}
        </button>
      ))}
      <button
        onClick={() => onPick("Любая марка")}
        className="ml-auto flex items-center gap-1 text-[14.5px] font-extrabold text-brand-500 transition hover:text-brand-600"
      >
        Все марки <ArrowRight size={16} strokeWidth={2.5} />
      </button>
    </div>
  );
}
