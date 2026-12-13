import Logo from "./Logo";

const links = ["О проекте", "Реклама на сайте", "Контакты", "Политика конфиденциальности"];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row">
        <Logo />
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[14px] font-bold text-ink-700 transition hover:text-brand-600"
            >
              {l}
            </a>
          ))}
        </nav>
        <p className="text-[13px] text-muted-400">© 2025 АвтоБлог — каталог автосалонов России</p>
      </div>
    </footer>
  );
}
