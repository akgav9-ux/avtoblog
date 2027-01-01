import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "../../../../../lib/supabase/admin";

type Props = { params: Promise<{ id: string }> };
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
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return "Некорректный адрес статьи.";
  if (payload.cover_image_url && !/^https:\/\//i.test(payload.cover_image_url)) return "Ссылка на обложку должна начинаться с https://.";
  if (payload.status && !["draft", "published"].includes(payload.status)) return "Неизвестный статус публикации.";
  return null;
}

export async function PATCH(request: NextRequest, { params }: Props) {
  const context = await getAdminContext();
  if (!context.configured || !context.supabase) return NextResponse.json({ error: "Supabase не настроен." }, { status: 503 });
  if (!context.isAdmin) return NextResponse.json({ error: "Нет доступа." }, { status: 403 });

  const { id } = await params;
  const payload = (await request.json()) as ArticlePayload;
  const validationError = validate(payload);
  if (validationError) return NextResponse.json({ error: validationError }, { status: 400 });

  const { data: current } = await context.supabase.from("articles").select("published_at").eq("id", id).maybeSingle();
  if (!current) return NextResponse.json({ error: "Статья не найдена." }, { status: 404 });
  const status = payload.status ?? "draft";
  const { error } = await context.supabase
    .from("articles")
    .update({
      title: payload.title!.trim(),
      slug: payload.slug!.trim(),
      excerpt: payload.excerpt!.trim(),
      category: payload.category?.trim() || "Статьи",
      cover_image_url: payload.cover_image_url || null,
      content_md: payload.content_md!.trim(),
      status,
      published_at: status === "published" ? current?.published_at ?? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    const message = error.code === "23505" ? "Такой адрес статьи уже существует." : "Не удалось обновить статью.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: NextRequest, { params }: Props) {
  const context = await getAdminContext();
  if (!context.configured || !context.supabase) return NextResponse.json({ error: "Supabase не настроен." }, { status: 503 });
  if (!context.isAdmin) return NextResponse.json({ error: "Нет доступа." }, { status: 403 });
  const { id } = await params;
  const { error } = await context.supabase.from("articles").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Не удалось удалить статью." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
