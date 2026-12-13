"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "../../../lib/supabase/client";

type ArticleDraft = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  cover_image_url: string | null;
  content_md: string;
  status: "draft" | "published";
  vk_post_id?: number | null;
};

const transliteration: Record<string, string> = {
  а:"a", б:"b", в:"v", г:"g", д:"d", е:"e", ё:"yo", ж:"zh", з:"z", и:"i", й:"y", к:"k", л:"l", м:"m", н:"n", о:"o", п:"p", р:"r", с:"s", т:"t", у:"u", ф:"f", х:"h", ц:"ts", ч:"ch", ш:"sh", щ:"shch", ъ:"", ы:"y", ь:"", э:"e", ю:"yu", я:"ya",
};

function makeSlug(value: string) {
  return value.toLowerCase().split("").map((char) => transliteration[char] ?? char)
    .join("").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

export default function ArticleEditor({ initial }: { initial?: ArticleDraft }) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Советы");
  const [coverImageUrl, setCoverImageUrl] = useState(initial?.cover_image_url ?? "");
  const [content, setContent] = useState(initial?.content_md ?? "");
  const [status, setStatus] = useState<"draft" | "published">(initial?.status ?? "draft");
  const [publishToVk, setPublishToVk] = useState(!initial?.vk_post_id);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function uploadCover(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Можно загружать только изображения.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Размер изображения не должен превышать 5 МБ.");
      return;
    }
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError("Сначала подключите Supabase.");
      return;
    }
    setUploading(true);
    setError("");
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("article-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });
    if (uploadError) {
      setError(uploadError.message);
    } else {
      const { data } = supabase.storage.from("article-images").getPublicUrl(path);
      setCoverImageUrl(data.publicUrl);
      setSuccess("Обложка загружена.");
    }
    setUploading(false);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const payload = { title, slug, excerpt, category, cover_image_url: coverImageUrl || null, content_md: content, status };
    const endpoint = initial ? `/api/admin/articles/${initial.id}` : "/api/admin/articles";
    const response = await fetch(endpoint, {
      method: initial ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as { error?: string; id?: string };
    if (!response.ok) {
      setError(data.error || "Не удалось сохранить статью.");
      setSaving(false);
      return;
    }
    const articleId = initial?.id ?? data.id;
    if (status === "published" && publishToVk && articleId) {
      const vkResponse = await fetch(`/api/admin/articles/${articleId}/publish-vk`, { method: "POST" });
      const vkData = (await vkResponse.json()) as { error?: string };
      if (!vkResponse.ok) {
        setError(`На сайте сохранено, но публикация в VK не удалась: ${vkData.error || "проверьте настройки VK"}`);
        setSaving(false);
        return;
      }
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={save} className="mt-8 space-y-6 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-7">
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-ink-800">Заголовок статьи</span>
        <input required value={title} onChange={(event) => {
          const next = event.target.value;
          setTitle(next);
          if (!slugTouched) setSlug(makeSlug(next));
        }} className="h-12 w-full rounded-xl border border-line px-4 text-sm text-ink-900 outline-none focus:border-brand-500" placeholder="Например: Как выбрать семейный автомобиль" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-ink-800">Адрес статьи (slug)</span>
        <input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={slug} onChange={(event) => {
          setSlugTouched(true);
          setSlug(makeSlug(event.target.value));
        }} className="h-12 w-full rounded-xl border border-line px-4 text-sm text-ink-900 outline-none focus:border-brand-500" placeholder="kak-vybrat-avtomobil" />
        <span className="mt-1 block text-xs text-muted-400">Будет адресом страницы после /blog/</span>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-ink-800">Краткое описание</span>
        <textarea required rows={3} value={excerpt} onChange={(event) => setExcerpt(event.target.value)} className="w-full rounded-xl border border-line px-4 py-3 text-sm text-ink-900 outline-none focus:border-brand-500" placeholder="Кратко расскажи, о чём материал." />
      </label>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink-800">Категория</span>
          <input value={category} onChange={(event) => setCategory(event.target.value)} className="h-12 w-full rounded-xl border border-line px-4 text-sm text-ink-900 outline-none focus:border-brand-500" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink-800">Статус</span>
          <select value={status} onChange={(event) => setStatus(event.target.value as "draft" | "published")} className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink-900 outline-none focus:border-brand-500">
            <option value="draft">Черновик</option>
            <option value="published">Опубликовать на сайте</option>
          </select>
          {status === "published" && !initial?.vk_post_id && (
            <label className="mt-3 flex items-start gap-2 text-sm text-ink-700">
              <input type="checkbox" checked={publishToVk} onChange={(event) => setPublishToVk(event.target.checked)} className="mt-0.5 h-4 w-4 accent-blue-600" />
              <span>После публикации на сайте отправить анонс статьи в сообщество VK</span>
            </label>
          )}
        </label>
      </div>

      <div className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink-800">Обложка статьи</span>
          <input type="url" value={coverImageUrl} onChange={(event) => setCoverImageUrl(event.target.value)} className="h-12 w-full rounded-xl border border-line px-4 text-sm text-ink-900 outline-none focus:border-brand-500" placeholder="https://..." />
        </label>
        <label className="inline-flex cursor-pointer items-center rounded-xl border border-line px-4 py-3 text-sm font-bold text-ink-700 hover:bg-slate-50">
          {uploading ? "Загружаем…" : "Или загрузить изображение"}
          <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={(event) => uploadCover(event.target.files?.[0])} />
        </label>
        {coverImageUrl && <img src={coverImageUrl} alt="Предпросмотр обложки" className="max-h-64 rounded-xl border border-line object-cover" />}
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-ink-800">Текст статьи</span>
        <textarea required rows={18} value={content} onChange={(event) => setContent(event.target.value)} className="w-full rounded-xl border border-line px-4 py-3 text-sm leading-7 text-ink-900 outline-none focus:border-brand-500" placeholder={"Вводи текст абзацами.\n\nДля подзаголовка начни строку с ##.\n\nДля списка используй строки с - в начале."} />
        <span className="mt-1 block text-xs text-muted-400">Поддерживаются абзацы, подзаголовки с ## и маркированные списки с -.</span>
      </label>

      {(error || success) && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${error ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>{error || success}</p>}
      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button type="submit" disabled={saving || uploading} className="rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-white hover:bg-brand-600 disabled:opacity-60">
          {saving ? "Сохраняем…" : "Сохранить статью"}
        </button>
        <button type="button" onClick={() => router.push("/admin")} className="rounded-xl border border-line px-5 py-3 text-sm font-bold text-ink-700 hover:bg-slate-50">Отмена</button>
      </div>
    </form>
  );
}
