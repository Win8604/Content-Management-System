"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { slugify } from "@/lib/utils";

interface Props {
  mode: "create" | "edit";
  initial?: {
    id?: string;
    title?: string;
    slug?: string;
    summary?: string;
    content?: string;
    thumbnail?: string;
    categoryId?: string;
    status?: string;
    seoTitle?: string;
    seoDescription?: string;
    tagIds?: string[];
  };
}

export default function PostForm({ mode, initial }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [summary, setSummary] = useState(initial?.summary || "");
  const [content, setContent] = useState(initial?.content || "");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail || "");
  const [categoryId, setCategoryId] = useState(initial?.categoryId || "");
  const [status, setStatus] = useState(initial?.status || "draft");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription || "");
  const [tagIds, setTagIds] = useState<string[]>(initial?.tagIds || []);
  const [autoSlug, setAutoSlug] = useState(mode === "create");
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([]);
  const [tags, setTags] = useState<Array<{ id: string; name: string }>>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/categories?limit=100").then((r) => r.json()),
      fetch("/api/tags?limit=100").then((r) => r.json()),
    ]).then(([c, t]) => {
      if (c.success) setCategories(c.data?.items || []);
      if (t.success) setTags(t.data?.items || []);
    });
  }, []);

  function handleTitle(v: string) {
    setTitle(v);
    if (autoSlug) setSlug(slugify(v));
  }

  function toggleTag(id: string) {
    setTagIds((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent, publishNow = false) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      title,
      slug: slug || slugify(title),
      summary,
      content,
      thumbnail,
      categoryId,
      tagIds,
      status: publishNow ? "published" : status,
      seoTitle,
      seoDescription,
    };
    try {
      const url = mode === "create" ? "/api/posts" : `/api/posts/${initial?.id}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Lỗi lưu bài viết");
        setLoading(false);
        return;
      }
      router.push("/admin/posts");
      router.refresh();
    } catch {
      setError("Lỗi kết nối");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="grid lg:grid-cols-3 gap-6">
      {error && (
        <div className="lg:col-span-3 rounded-md bg-destructive/10 text-destructive text-sm px-3 py-2">
          {error}
        </div>
      )}

      <div className="lg:col-span-2 space-y-5">
        <div className="space-y-2">
          <label className="label">Tiêu đề *</label>
          <input
            className="input text-lg font-medium"
            value={title}
            onChange={(e) => handleTitle(e.target.value)}
            required
            placeholder="Nhập tiêu đề bài viết..."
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

        <div className="space-y-2">
          <label className="label">Tóm tắt</label>
          <textarea
            className="input min-h-[80px]"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Mô tả ngắn cho bài viết..."
          />
        </div>

        <div className="space-y-2">
          <label className="label">Nội dung *</label>
          <textarea
            className="input min-h-[400px] font-mono text-sm"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            placeholder="Viết nội dung bài viết (HTML/Markdown)..."
          />
          <p className="text-xs text-muted-foreground">
            Mẹo: Hỗ trợ HTML. Có thể tích hợp Rich Text Editor nâng cao hơn.
          </p>
        </div>

        {/* SEO */}
        <details className="card p-4">
          <summary className="font-medium cursor-pointer">Tối ưu SEO</summary>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <label className="label">Meta Title</label>
              <input
                className="input"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Để trống = tiêu đề bài viết"
              />
            </div>
            <div className="space-y-2">
              <label className="label">Meta Description</label>
              <textarea
                className="input min-h-[70px]"
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
              />
            </div>
          </div>
        </details>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <div className="card p-4 space-y-4">
          <div>
            <h3 className="font-semibold mb-3">Xuất bản</h3>
            <div className="space-y-2">
              <label className="label">Trạng thái</label>
              <select
                className="input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="draft">Bản nháp</option>
                <option value="published">Đã xuất bản</option>
                <option value="archived">Lưu trữ</option>
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Lưu
              </button>
              {status !== "published" && (
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e as any, true)}
                  className="btn btn-outline"
                  disabled={loading}
                >
                  Xuất bản
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="font-semibold">Danh mục</h3>
          <select
            className="input"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">— Chọn danh mục —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="font-semibold">Thẻ</h3>
          {tags.length === 0 ? (
            <p className="text-xs text-muted-foreground">Chưa có thẻ nào.</p>
          ) : (
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
              {tags.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTag(t.id)}
                  className={`badge cursor-pointer ${
                    tagIds.includes(t.id)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted hover:bg-accent"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="card p-4 space-y-3">
          <h3 className="font-semibold">Ảnh đại diện</h3>
          <input
            className="input"
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
            placeholder="URL ảnh..."
          />
          {thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbnail}
              alt="thumbnail preview"
              className="w-full h-32 object-cover rounded-md bg-muted"
            />
          )}
        </div>

        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-outline w-full"
        >
          Hủy
        </button>
      </div>
    </form>
  );
}