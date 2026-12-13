import Logo from "./Logo";

const links = [
  { label: "О проекте", href: "#top" },
  { label: "Автосалоны", href: "#dealers" },
  { label: "Материалы", href: "#news" },
  { label: "Каталог марок", href: "#brands" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row">
        <a href="#top" aria-label="АвтоБлог — на главную">
          <Logo />
        </a>
        <nav aria-label="Навигация в подвале" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-bold text-ink-700 transition hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-[13px] text-muted-400">© {new Date().getFullYear()} АвтоБлог</p>
      </div>
    </footer>
  );
}