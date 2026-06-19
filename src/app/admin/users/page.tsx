import Link from "next/link";
import { PlusCircle, Pencil, Users as UsersIcon, ShieldCheck } from "lucide-react";
import { UserService } from "@/services/user.service";
import { getSession } from "@/lib/auth";
import DeleteButton from "../_components/delete-button";

export const metadata = { title: "Quản lý người dùng" };
export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, { label: string; cls: string }> = {
  active: { label: "Hoạt động", cls: "border-emerald-500/30 text-emerald-600 bg-emerald-50" },
  inactive: { label: "Không hoạt động", cls: "border-muted text-muted-foreground" },
  blocked: { label: "Bị khóa", cls: "border-red-500/30 text-red-600 bg-red-50" },
};

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const session = await getSession();
  const { page, q } = await searchParams;
  const data = await UserService.list({
    page: page ? Number(page) : 1,
    limit: 12,
    q,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <UsersIcon className="h-6 w-6" />
            Người dùng
          </h1>
          <p className="text-muted-foreground text-sm">
            Quản lý tài khoản và phân quyền
          </p>
        </div>
        <Link href="/admin/users/create" className="btn btn-primary">
          <PlusCircle className="h-4 w-4" />
          Tạo người dùng
        </Link>
      </div>

      <form className="flex gap-2">
        <input
          name="q"
          defaultValue={q || ""}
          placeholder="Tìm theo tên hoặc email..."
          className="input max-w-xs"
        />
        <button className="btn btn-outline">Tìm</button>
      </form>

      {data.items.length === 0 ? (
        <div className="card p-12 text-center text-muted-foreground">
          Chưa có người dùng nào.
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-4 py-3">Người dùng</th>
                  <th className="text-left font-medium px-4 py-3">Vai trò</th>
                  <th className="text-left font-medium px-4 py-3">Trạng thái</th>
                  <th className="text-right font-medium px-4 py-3">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.items.map((u) => {
                  const st = STATUS_LABELS[u.status || "active"] || STATUS_LABELS.active;
                  const isSelf = session?.userId === u.id;
                  return (
                    <tr key={u.id} className="hover:bg-muted/30">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-primary/10 grid place-items-center text-sm font-semibold text-primary">
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/admin/users/edit/${u.id}`}
                              className="font-medium hover:text-primary flex items-center gap-1.5"
                            >
                              {u.name}
                              {isSelf && (
                                <span className="badge border-primary/30 text-primary text-[10px]">
                                  Bạn
                                </span>
                              )}
                            </Link>
                            <p className="text-xs text-muted-foreground truncate">
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {u.roles.length === 0 ? (
                            <span className="text-xs text-muted-foreground">—</span>
                          ) : (
                            u.roles.map((r) => (
                              <span
                                key={r}
                                className="badge border-primary/30 text-primary"
                              >
                                <ShieldCheck className="h-3 w-3 mr-0.5" />
                                {r}
                              </span>
                            ))
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${st.cls}`}>{st.label}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/users/edit/${u.id}`}
                            className="btn btn-outline btn-sm"
                            title="Sửa"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          {!isSelf && (
                            <DeleteButton
                              id={u.id}
                              endpoint="/api/users"
                              label={u.name}
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: data.totalPages }).map((_, i) => (
            <Link
              key={i}
              href={`/admin/users?page=${i + 1}${q ? `&q=${q}` : ""}`}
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