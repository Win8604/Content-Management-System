"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { slugify } from "@/lib/utils";

interface Props {
  mode: "create" | "edit";
  initial?: { id?: string; name?: string; slug?: string };
}

export default function TagForm({ mode, initial }: Props) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [autoSlug, setAutoSlug] = useState(mode === "create");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleName(v: string) {
    setName(v);
    if (autoSlug) setSlug(slugify(v));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = { name, slug: slug || slugify(name) };
    try {
      const url = mode === "create" ? "/api/tags" : `/api/tags/${initial?.id}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Lỗi lưu thẻ");
        setLoading(false);
        return;
      }
      router.push("/admin/tags");
      router.refresh();
    } catch {
      setError("Lỗi kết nối");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <div className="rounded-md bg-destructive/10 text-destructive text-sm px-3 py-2">
          {error}
        </div>
      )}
      <div className="space-y-2">
        <label className="label">Tên thẻ *</label>
        <input
          className="input"
          value={name}
          onChange={(e) => handleName(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="label">Slug *</label>
          <label className="text-xs text-muted-foreground flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={autoSlug}
              onChange={(e) => setAutoSlug(e.target.checked)}
            />
            Tự động
          </label>
        </div>
        <input
          className="input font-mono"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
        />
      </div>
      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {mode === "create" ? "Tạo mới" : "Cập nhật"}
        </button>
        <button type="button" onClick={() => router.back()} className="btn btn-outline">
          Hủy
        </button>
      </div>
    </form>
  );
}