import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Search, type LucideIcon } from "lucide-react";

type SearchSelectProps = {
  icon: LucideIcon;
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function SearchSelect({ icon: Icon, label, placeholder, value, options, onChange }: SearchSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative min-w-0 flex-1">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((current) => !current)}
        className="flex h-full w-full items-center gap-3 px-4 py-2.5 text-left"
      >
        <Icon size={22} strokeWidth={1.8} className="shrink-0 text-muted-400" />
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-extrabold text-ink-900">{label}</span>
          <span className={`block truncate text-[13px] ${value ? "font-semibold text-ink-700" : "text-muted-400"}`}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-full z-40 mt-2 max-h-64 overflow-auto rounded-xl border border-line bg-white py-1.5 shadow-xl shadow-slate-900/10"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === value}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-[14px] transition hover:bg-brand-50 ${
                option === value ? "font-bold text-brand-600" : "text-ink-700"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type SearchBarProps = {
  region: string;
  city: string;
  brand: string;
  onRegion: (value: string) => void;
  onCity: (value: string) => void;
  onBrand: (value: string) => void;
  onSubmit: () => void;
  regionOptions: string[];
  cityOptions: string[];
  brandOptions: string[];
  icons: { region: LucideIcon; city: LucideIcon; car: LucideIcon };
};

export default function SearchBar(props: SearchBarProps & { children?: ReactNode }) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        props.onSubmit();
      }}
      className="flex flex-col gap-2 rounded-[20px] border border-white bg-white p-2 shadow-[0_16px_44px_rgba(23,64,128,0.14)] md:flex-row md:items-stretch md:gap-0"
    >
      <SearchSelect
        icon={props.icons.region}
        label="Регион"
        placeholder="Любой регион"
        value={props.region}
        options={["", ...props.regionOptions]}
        onChange={props.onRegion}
      />
      <div className="hidden w-px shrink-0 bg-line md:my-2.5 md:block" />
      <SearchSelect
        icon={props.icons.city}
        label="Город"
        placeholder="Любой город"
        value={props.city}
        options={["", ...props.cityOptions]}
        onChange={props.onCity}
      />
      <div className="hidden w-px shrink-0 bg-line md:my-2.5 md:block" />
      <SearchSelect
        icon={props.icons.car}
        label="Марка автомобиля"
        placeholder="Любая марка"
        value={props.brand}
        options={props.brandOptions}
        onChange={props.onBrand}
      />
      <button
        type="submit"
        className="flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-[14px] bg-brand-500 px-8 text-[16px] font-extrabold text-white shadow-md shadow-brand-500/30 transition hover:bg-brand-600 md:ml-2"
      >
        <Search size={19} strokeWidth={2.4} />
        Найти
      </button>
    </form>
  );
}