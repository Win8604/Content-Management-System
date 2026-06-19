import Link from "next/link";
import { PlusCircle, Pencil, Tags as TagsIcon } from "lucide-react";
import { TagService } from "@/services/tag.service";
import DeleteButton from "../_components/delete-button";

export const metadata = { title: "Quản lý thẻ" };

export default async function TagsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page, q } = await searchParams;
  const data = await TagService.list({
    page: page ? Number(page) : 1,
    limit: 12,
    q,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <TagsIcon className="h-6 w-6" />
            Thẻ
          </h1>
          <p className="text-muted-foreground text-sm">Quản lý thẻ bài viết</p>
        </div>
        <Link href="/admin/tags/create" className="btn btn-primary">
          <PlusCircle className="h-4 w-4" />
          Tạo thẻ
        </Link>
      </div>

      <form className="flex gap-2">
        <input
          name="q"
          defaultValue={q || ""}
          placeholder="Tìm thẻ..."
          className="input max-w-xs"
        />
        <button className="btn btn-outline">Tìm</button>
      </form>

      {data.items.length === 0 ? (
        <div className="card p-12 text-center text-muted-foreground">
          Chưa có thẻ nào.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {data.items.map((t) => (
            <div key={t.id} className="card p-4 group">
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <Link
                    href={`/admin/tags/edit/${t.id}`}
                    className="font-medium hover:text-primary truncate block"
                  >
                    {t.name}
                  </Link>
                  <p className="text-xs text-muted-foreground font-mono truncate">{t.slug}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/admin/tags/edit/${t.id}`}
                    className="btn btn-outline btn-sm"
                    title="Sửa"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <DeleteButton id={t.id} endpoint="/api/tags" label={t.name} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: data.totalPages }).map((_, i) => (
            <Link
              key={i}
              href={`/admin/tags?page=${i + 1}${q ? `&q=${q}` : ""}`}
              className={`px-3 py-1.5 rounded-md text-sm ${
                data.page === i + 1
                  ? "bg-primary text-primary-foreground"
                  : "border hover:bg-accent"
              }`}
            >
              {i + 1}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}