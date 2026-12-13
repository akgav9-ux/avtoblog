import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "../../../../lib/supabase/admin";

type ArticlePayload = {
  title?: string;
  slug?: string;
  excerpt?: string;
  category?: string;
  cover_image_url?: string | null;
  content_md?: string;
  status?: "draft" | "published";
};

function validate(payload: ArticlePayload) {
  const title = payload.title?.trim() ?? "";
  const slug = payload.slug?.trim() ?? "";
  const excerpt = payload.excerpt?.trim() ?? "";
  const content = payload.content_md?.trim() ?? "";
  if (!title || !excerpt || !content) return "Заполни заголовок, описание и текст статьи.";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return "Адрес статьи должен содержать латинские буквы, цифры и дефисы.";
  if (title.length > 180 || excerpt.length > 500) return "Заголовок или описание слишком длинные.";
  if (content.length > 100000) return "Текст статьи слишком большой.";
  if (payload.cover_image_url && !/^https:\/\//i.test(payload.cover_image_url)) return "Ссылка на обложку должна начинаться с https://.";
  if (payload.status && !["draft", "published"].includes(payload.status)) return "Неизвестный статус публикации.";
  return null;
}

export async function POST(request: NextRequest) {
  const context = await getAdminContext();
  if (!context.configured || !context.supabase) return NextResponse.json({ error: "Supabase не настроен." }, { status: 503 });
  if (!context.isAdmin) return NextResponse.json({ error: "Нет доступа." }, { status: 403 });

  const payload = (await request.json()) as ArticlePayload;
  const validationError = validate(payload);
  if (validationError) return NextResponse.json({ error: validationError }, { status: 400 });

  const status = payload.status ?? "draft";
  const { data, error } = await context.supabase
    .from("articles")
    .insert({
      title: payload.title!.trim(),
      slug: payload.slug!.trim(),
      excerpt: payload.excerpt!.trim(),
      category: payload.category?.trim() || "Статьи",
      cover_image_url: payload.cover_image_url || null,
      content_md: payload.content_md!.trim(),
      status,
      published_at: status === "published" ? new Date().toISOString() : null,
    })
    .select("id")
    .single();

  if (error) {
    const message = error.code === "23505" ? "Такой адрес статьи уже существует." : "Не удалось сохранить статью.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  return NextResponse.json({ id: data.id }, { status: 201 });
}
