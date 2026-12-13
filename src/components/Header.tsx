import { useState } from "react";
import {
  Home,
  CarFront,
  Newspaper,
  Compass,
  Gauge,
  ShieldCheck,
  LayoutGrid,
  Search,
  User,
  ChevronDown,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";

type NavItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  chevron?: boolean;
};

const nav: NavItem[] = [
  { label: "Главная", icon: Home, active: true },
  { label: "Автосалоны", icon: CarFront, chevron: true },
  { label: "Новости", icon: Newspaper },
  { label: "Обзоры", icon: Compass },
  { label: "Тест-драйвы", icon: Gauge },
  { label: "Советы", icon: ShieldCheck },
  { label: "Каталог", icon: LayoutGrid, chevron: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center gap-4 px-6">
        <Logo />

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-[14.5px] font-bold transition ${
                item.active
                  ? "bg-brand-500 text-white shadow-md shadow-brand-500/30"
                  : "text-ink-700 hover:bg-brand-50 hover:text-ink-900"
              }`}
            >
              <item.icon size={18} strokeWidth={2.2} />
              {item.label}
              {item.chevron && <ChevronDown size={15} className="opacity-70" />}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <button
            aria-label="Поиск"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-slate-100"
          >
            <Search size={21} strokeWidth={2.2} />
          </button>
          <button
            aria-label="Личный кабинет"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-white transition hover:bg-ink-800"
          >
            <User size={20} strokeWidth={2.2} />
          </button>
          <button
            aria-label="Меню"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 hover:bg-slate-100 lg:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-6 py-3 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-bold ${
                item.active ? "bg-brand-50 text-brand-600" : "text-ink-700"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
