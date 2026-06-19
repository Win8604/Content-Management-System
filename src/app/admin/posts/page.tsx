import Link from "next/link";
import { PlusCircle, Pencil, FileText, Eye } from "lucide-react";
import { PostService } from "@/services/post.service";
import { formatDate, truncate } from "@/lib/utils";
import DeleteButton from "../_components/delete-button";

export const metadata = { title: "Quản lý bài viết" };

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; status?: string }>;
}) {
  const { page, q, status } = await searchParams;
  const data = await PostService.list({
    page: page ? Number(page) : 1,
    limit: 10,
    q,
    status: status && status !== "all" ? status : undefined,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Bài viết
          </h1>
          <p className="text-muted-foreground text-sm">Quản lý bài viết</p>
        </div>
        <Link href="/admin/posts/create" className="btn btn-primary">
          <PlusCircle className="h-4 w-4" />
          Tạo bài viết
        </Link>
      </div>

      <form className="flex flex-wrap gap-2">
        <input
          name="q"
          defaultValue={q || ""}
          placeholder="Tìm bài viết..."
          className="input max-w-xs"
        />
        <select name="status" defaultValue={status || "all"} className="input max-w-[140px]">
          <option value="all">Tất cả trạng thái</option>
          <option value="draft">Bản nháp</option>
          <option value="published">Đã xuất bản</option>
          <option value="archived">Lưu trữ</option>
        </select>
        <button className="btn btn-outline">Lọc</button>
      </form>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left font-medium px-4 py-3">Tiêu đề</th>
                <th className="text-left font-medium px-4 py-3">Danh mục</th>
                <th className="text-left font-medium px-4 py-3">Tác giả</th>
                <th className="text-left font-medium px-4 py-3">Trạng thái</th>
                <th className="text-left font-medium px-4 py-3">Ngày tạo</th>
                <th className="text-right font-medium px-4 py-3">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {data.items.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted-foreground py-10">
                    Chưa có bài viết nào.
                  </td>
                </tr>
              )}
              {data.items.map((p) => (
                <tr key={p.id} className="border-t hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.thumbnail}
                          alt={p.title}
                          className="h-10 w-14 rounded object-cover bg-muted shrink-0"
                        />
                      ) : (
                        <div className="h-10 w-14 rounded bg-muted grid place-items-center shrink-0">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-medium truncate max-w-xs">{p.title}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-xs">
                          {truncate(p.summary || "", 60)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {p.category?.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {p.author?.name || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`badge ${
                        p.status === "published"
                          ? "border-green-200 text-green-700 bg-green-50"
                          : p.status === "archived"
                          ? "border-gray-200 text-gray-700 bg-gray-50"
                          : "border-amber-200 text-amber-700 bg-amber-50"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {formatDate(p.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {p.status === "published" && (
                        <Link
                          href={`/blog/${p.slug}`}
                          target="_blank"
                          className="btn btn-outline btn-sm"
                          title="Xem"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/posts/edit/${p.id}`}
                        className="btn btn-outline btn-sm"
                        title="Sửa"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <DeleteButton id={p.id} endpoint="/api/posts" label={p.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: data.totalPages }).map((_, i) => (
            <Link
              key={i}
              href={`/admin/posts?page=${i + 1}${q ? `&q=${q}` : ""}${status ? `&status=${status}` : ""}`}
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