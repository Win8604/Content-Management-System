import Link from "next/link";
import { PlusCircle, Pencil, FolderTree } from "lucide-react";
import { CategoryService } from "@/services/category.service";
import { formatDate } from "@/lib/utils";
import DeleteButton from "../_components/delete-button";

export const metadata = { title: "Quản lý danh mục" };

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page, q } = await searchParams;
  const data = await CategoryService.list({
    page: page ? Number(page) : 1,
    limit: 10,
    q,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FolderTree className="h-6 w-6" />
            Danh mục
          </h1>
          <p className="text-muted-foreground text-sm">Quản lý danh mục bài viết</p>
        </div>
        <Link href="/admin/categories/create" className="btn btn-primary">
          <PlusCircle className="h-4 w-4" />
          Tạo danh mục
        </Link>
      </div>

      <form className="flex gap-2">
        <input
          name="q"
          defaultValue={q || ""}
          placeholder="Tìm danh mục..."
          className="input max-w-xs"
        />
        <button className="btn btn-outline">Tìm</button>
      </form>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left font-medium px-4 py-3">Tên</th>
                <th className="text-left font-medium px-4 py-3">Slug</th>
                <th className="text-left font-medium px-4 py-3">Trạng thái</th>
                <th className="text-left font-medium px-4 py-3">Ngày tạo</th>
                <th className="text-right font-medium px-4 py-3">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {data.items.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted-foreground py-10">
                    Chưa có danh mục nào.
                  </td>
                </tr>
              )}
              {data.items.map((c) => (
                <tr key={c.id} className="border-t hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{c.slug}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${
                      c.status === "active"
                        ? "border-green-200 text-green-700 bg-green-50"
                        : "border-gray-200 text-gray-700 bg-gray-50"
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(c.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/categories/edit/${c.id}`}
                        className="btn btn-outline btn-sm"
                        title="Sửa"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <DeleteButton id={c.id} endpoint="/api/categories" label={c.name} />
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
              href={`/admin/categories?page=${i + 1}${q ? `&q=${q}` : ""}`}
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