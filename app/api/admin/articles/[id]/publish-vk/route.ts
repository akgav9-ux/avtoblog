import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "../../../../../../lib/supabase/admin";

type Props = { params: Promise<{ id: string }> };
type VkResponse = { response?: { post_id?: number }; error?: { error_msg?: string; error_code?: number } };

export async function POST(_request: NextRequest, { params }: Props) {
  const context = await getAdminContext();
  if (!context.configured || !context.supabase) return NextResponse.json({ error: "Supabase не настроен." }, { status: 503 });
  if (!context.isAdmin) return NextResponse.json({ error: "Нет доступа." }, { status: 403 });

  const accessToken = process.env.VK_ACCESS_TOKEN;
  const groupId = process.env.VK_GROUP_ID?.replace(/\D/g, "");
  if (!accessToken || !groupId) {
    return NextResponse.json({ error: "Добавьте VK_ACCESS_TOKEN и VK_GROUP_ID в переменные окружения Layero." }, { status: 503 });
  }

  const { id } = await params;
  const { data: article, error: articleError } = await context.supabase
    .from("articles")
    .select("title, slug, excerpt, status, cover_image_url, vk_post_id")
    .eq("id", id)
    .maybeSingle();

  if (articleError || !article) return NextResponse.json({ error: "Статья не найдена." }, { status: 404 });
  if (article.status !== "published") return NextResponse.json({ error: "Сначала опубликуйте статью на сайте." }, { status: 400 });
  if (article.vk_post_id) return NextResponse.json({ error: "Эта статья уже опубликована в VK." }, { status: 409 });

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://avtoblog.layero.app").replace(/\/$/, "");
  const articleUrl = `${siteUrl}/blog/${article.slug}`;
  const message = [article.title, article.excerpt, `Читать полностью: ${articleUrl}`].filter(Boolean).join("\n\n");
  const paramsBody = new URLSearchParams({
    owner_id: `-${groupId}`,
    from_group: "1",
    message,
    attachments: articleUrl,
    access_token: accessToken,
    v: "5.199",
  });

  const response = await fetch("https://api.vk.com/method/wall.post", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: paramsBody,
    cache: "no-store",
  });
  const result = (await response.json()) as VkResponse;

  if (!response.ok || result.error || !result.response?.post_id) {
    const reason = result.error?.error_msg || "VK API не подтвердил публикацию.";
    await context.supabase.from("articles").update({ vk_publish_error: reason }).eq("id", id);
    return NextResponse.json({ error: reason }, { status: 502 });
  }

  const postId = result.response.post_id;
  const { error: saveError } = await context.supabase
    .from("articles")
    .update({ vk_post_id: postId, vk_published_at: new Date().toISOString(), vk_publish_error: null })
    .eq("id", id);

  if (saveError) {
    return NextResponse.json({ error: "VK создал запись, но не удалось сохранить её ID. Не нажимайте публикацию повторно; проверьте стену сообщества." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, postId });
}
