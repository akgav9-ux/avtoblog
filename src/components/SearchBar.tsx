import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, type LucideIcon } from "lucide-react";

type RemoteOption = { value: string; label: string };

type SearchSelectProps = {
  icon: LucideIcon;
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  remoteLocation?: boolean;
};

function SearchSelect({
  icon: Icon,
  label,
  placeholder,
  value,
  options,
  onChange,
  remoteLocation = false,
}: SearchSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [remoteOptions, setRemoteOptions] = useState<RemoteOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (!open || !remoteLocation || query.trim().length < 2) {
      setRemoteOptions([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/locations?q=${encodeURIComponent(query.trim())}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Не удалось загрузить адресный справочник");
        const data = (await response.json()) as { results?: RemoteOption[] };
        setRemoteOptions(data.results ?? []);
      } catch (cause) {
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause.message : "Ошибка поиска");
          setRemoteOptions([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, query, remoteLocation]);

  const filteredOptions = useMemo(
    () => options.filter((option) => option.toLocaleLowerCase("ru").includes(query.toLocaleLowerCase("ru"))),
    [options, query],
  );

  const choose = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={ref} className={`relative min-w-0 flex-1 ${open ? "z-50" : "z-0"}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-[64px] w-full items-center gap-3 px-4 py-2.5 text-left"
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
          className="absolute left-0 right-0 top-full z-[100] mt-2 max-h-80 min-w-[250px] overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl shadow-slate-900/20"
        >
          <div className="border-b border-slate-100 bg-white p-2">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={remoteLocation ? "Начните вводить название..." : "Поиск в списке..."}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="max-h-64 overflow-y-auto bg-white py-1.5">
            {remoteLocation ? (
              <>
                {loading && <p className="px-4 py-3 text-sm text-slate-500">Ищем в адресном справочнике…</p>}
                {!loading && error && <p className="px-4 py-3 text-sm text-rose-600">{error}</p>}
                {!loading && !error && query.trim().length < 2 && (
                  <p className="px-4 py-3 text-sm text-slate-500">Введите минимум 2 буквы. Найдём города, районы и населённые пункты.</p>
                )}
                {!loading && !error && query.trim().length >= 2 && remoteOptions.length === 0 && (
                  <p className="px-4 py-3 text-sm text-slate-500">Ничего не найдено. Попробуйте другое написание.</p>
                )}
                {remoteOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={option.value === value}
                    onClick={() => choose(option.value)}
                    className="block w-full px-4 py-2.5 text-left text-sm text-slate-800 transition hover:bg-blue-50"
                  >
                    {option.label}
                  </button>
                ))}
              </>
            ) : (
              <>
                <button
                  type="button"
                  role="option"
                  aria-selected={!value}
                  onClick={() => choose("")}
                  className="block w-full px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-blue-50"
                >
                  {placeholder}
                </button>
                {filteredOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={option === value}
                    onClick={() => choose(option)}
                    className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-blue-50 ${option === value ? "font-bold text-blue-700" : "text-slate-800"}`}
                  >
                    {option}
                  </button>
                ))}
                {filteredOptions.length === 0 && (
                  <p className="px-4 py-3 text-sm text-slate-500">В списке ничего не найдено.</p>
                )}
              </>
            )}
          </div>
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

export default function SearchBar(props: SearchBarProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        props.onSubmit();
      }}
      className="relative z-30 flex flex-col gap-2 rounded-[20px] border border-white bg-white p-2 shadow-[0_16px_44px_rgba(23,64,128,0.14)] md:flex-row md:items-stretch md:gap-0"
    >
      <SearchSelect
        icon={props.icons.region}
        label="Регион"
        placeholder="Любой регион"
        value={props.region}
        options={props.regionOptions}
        onChange={props.onRegion}
      />
      <div className="hidden w-px shrink-0 bg-line md:my-2.5 md:block" />
      <SearchSelect
        icon={props.icons.city}
        label="Город / район"
        placeholder="Любой город или район"
        value={props.city}
        options={props.cityOptions}
        onChange={props.onCity}
        remoteLocation
      />
      <div className="hidden w-px shrink-0 bg-line md:my-2.5 md:block" />
      <SearchSelect
        icon={props.icons.car}
        label="Марка автомобиля"
        placeholder="Любая марка"
        value={props.brand === "Любая марка" ? "" : props.brand}
        options={props.brandOptions.filter((item) => item !== "Любая марка")}
        onChange={(next) => props.onBrand(next || "Любая марка")}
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
