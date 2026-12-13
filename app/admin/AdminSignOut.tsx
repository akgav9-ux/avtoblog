"use client";

import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "../../lib/supabase/client";

export default function AdminSignOut() {
  const router = useRouter();

  async function signOut() {
    const supabase = createBrowserSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button onClick={signOut} className="rounded-lg border border-line px-3 py-2 text-sm font-bold text-ink-700 hover:bg-slate-50">
      Выйти
    </button>
  );
}
