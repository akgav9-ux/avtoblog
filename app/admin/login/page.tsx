import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminContext } from "../../../lib/supabase/admin";
import AdminLoginForm from "./AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const context = await getAdminContext();
  if (context.configured && context.userId && context.isAdmin) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-page px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-line bg-white p-7 shadow-xl shadow-slate-900/5">
        <Link href="/" className="text-sm font-bold text-brand-600 hover:text-brand-700">← На сайт</Link>
        <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-500">АвтоБлог</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">Вход в редакцию</h1>
        <p className="mt-3 text-sm leading-6 text-muted-500">Закрытая панель для управления статьями и публикациями.</p>
        {!context.configured ? (
          <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Админ-панель пока не подключена. Сначала создайте проект Supabase, выполните SQL из <code>supabase/schema.sql</code> и добавьте переменные окружения в Layero.
          </div>
        ) : context.userId && !context.isAdmin ? (
          <div className="mt-7 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-800">
            Этот аккаунт вошёл в систему, но не добавлен в список администраторов. Добавьте его UUID в таблицу <code>admin_users</code>.
          </div>
        ) : (
          <AdminLoginForm />
        )}
      </div>
    </main>
  );
}
