"use client";

import { useState } from "react";

export default function VKPublishButton({ articleId, alreadyPublished }: { articleId: string; alreadyPublished: boolean }) {
  const [done, setDone] = useState(alreadyPublished);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function publish() {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/articles/${articleId}/publish-vk`, { method: "POST" });
      const data = (await response.json()) as { error?: string; postId?: number };
      if (!response.ok) throw new Error(data.error || "Не удалось отправить запись в VK");
      setDone(true);
      setMessage(data.postId ? `Опубликовано · запись #${data.postId}` : "Опубликовано в VK");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ошибка публикации");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={publish}
        disabled={loading || done}
        className="rounded-lg border border-[#c9d8f0] bg-[#f1f6ff] px-3 py-2 text-sm font-bold text-[#2455a6] hover:bg-[#e6efff] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Отправляем…" : done ? "VK опубликован" : "Опубликовать в VK"}
      </button>
      {message && <span className="max-w-56 text-xs text-muted-500">{message}</span>}
    </div>
  );
}
