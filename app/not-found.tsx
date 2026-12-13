import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand-500">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-ink-900">Страница не найдена</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-500">
        Возможно, адрес изменился или такой страницы ещё нет в каталоге.
      </p>
      <Link href="/" className="mt-6 rounded-xl bg-brand-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-600">
        На главную
      </Link>
    </main>
  );
}
