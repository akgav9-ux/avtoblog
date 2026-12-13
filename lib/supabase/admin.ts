import { createSupabaseServerClient } from "./server";

export async function getAdminContext() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { configured: false as const, supabase: null, userId: null, isAdmin: false };
  }

  const { data, error } = await supabase.auth.getClaims();
  const subject = data?.claims?.sub;
  const userId = typeof subject === "string" ? subject : null;
  if (error || !userId) {
    return { configured: true as const, supabase, userId: null, isAdmin: false };
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  return { configured: true as const, supabase, userId, isAdmin: Boolean(admin) };
}
