import { useState } from "react";
import {
  Home,
  CarFront,
  Newspaper,
  Compass,
  Gauge,
  ShieldCheck,
  LayoutGrid,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";

type NavItem = {
  label: string;
  icon: LucideIcon;
  href: string;
  active?: boolean;
};

const nav: NavItem[] = [
  { label: "Главная", icon: Home, href: "#top", active: true },
  { label: "Автосалоны", icon: CarFront, href: "#dealers" },
  { label: "Новости", icon: Newspaper, href: "#news" },
  { label: "Обзоры", icon: Compass, href: "#news" },
  { label: "Тест-драйвы", icon: Gauge, href: "#news" },
  { label: "Советы", icon: ShieldCheck, href: "#news" },
  { label: "Каталог", icon: LayoutGrid, href: "#brands" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center gap-4 px-6">
        <a href="#top" aria-label="АвтоБлог — на главную">
          <Logo />
        </a>

        <nav aria-label="Основная навигация" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-[14.5px] font-bold transition ${
                item.active
                  ? "bg-brand-500 text-white shadow-md shadow-brand-500/30"
                  : "text-ink-700 hover:bg-brand-50 hover:text-ink-900"
              }`}
            >
              <item.icon size={18} strokeWidth={2.2} />
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-slate-100 lg:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Мобильная навигация" className="border-t border-line bg-white px-6 py-3 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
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