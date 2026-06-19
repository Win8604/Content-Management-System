import Link from "next/link";
import {
  FileText,
  FolderTree,
  Tags,
  Users,
  MessageSquare,
  TrendingUp,
  Eye,
  PlusCircle,
} from "lucide-react";
import { DashboardService } from "@/services/dashboard.service";
import { formatDate, truncate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [{ stats, recentPosts, activities }] = await Promise.all([
    Promise.all([
      DashboardService.getStats(),
      DashboardService.getRecentPosts(5),
      DashboardService.getRecentActivities(10),
    ]).then(([stats, recentPosts, activities]) => ({
      stats,
      recentPosts,
      activities,
    })),
  ]);

  const cards = [
    { label: "Bài viết", value: stats.posts, icon: FileText, color: "text-blue-600 bg-blue-50" },
    { label: "Đã xuất bản", value: stats.publishedPosts, icon: TrendingUp, color: "text-green-600 bg-green-50" },
    { label: "Bản nháp", value: stats.drafts, icon: FileText, color: "text-amber-600 bg-amber-50" },
    { label: "Danh mục", value: stats.categories, icon: FolderTree, color: "text-purple-600 bg-purple-50" },
    { label: "Thẻ", value: stats.tags, icon: Tags, color: "text-pink-600 bg-pink-50" },
    { label: "Người dùng", value: stats.users, icon: Users, color: "text-indigo-600 bg-indigo-50" },
    { label: "Bình luận", value: stats.comments, icon: MessageSquare, color: "text-cyan-600 bg-cyan-50" },
    { label: "Chờ duyệt", value: stats.pendingComments, icon: Eye, color: "text-red-600 bg-red-50" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tổng quan</h1>
          <p className="text-muted-foreground text-sm">Thống kê hệ thống CMS</p>
        </div>
        <Link href="/admin/posts/create" className="btn btn-primary">
          <PlusCircle className="h-4 w-4" />
          Tạo bài viết
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{c.label}</span>
              <div className={`h-9 w-9 rounded-lg grid place-items-center ${c.color}`}>
                <c.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2 text-3xl font-bold">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent posts */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Bài viết gần đây</h2>
            <Link href="/admin/posts" className="text-sm text-primary hover:underline">
              Xem tất cả
            </Link>
          </div>
          <div className="space-y-3">
            {recentPosts.length === 0 && (
              <p className="text-sm text-muted-foreground py-6 text-center">
                Chưa có bài viết nào.
              </p>
            )}
            {recentPosts.map((p) => (
              <Link
                key={p.id}
                href={`/admin/posts/edit/${p.id}`}
                className="flex items-center gap-3 rounded-md p-2 hover:bg-accent transition-colors"
              >
                {p.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="h-12 w-16 rounded object-cover bg-muted"
                  />
                ) : (
                  <div className="h-12 w-16 rounded bg-muted grid place-items-center">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{p.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.category?.name || "Không danh mục"} · {formatDate(p.publishedAt)}
                  </p>
                </div>
                <span className={`badge ${
                  p.status === "published"
                    ? "border-green-200 text-green-700 bg-green-50"
                    : "border-amber-200 text-amber-700 bg-amber-50"
                }`}>
                  {p.status}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="card p-5">
          <h2 className="font-semibold mb-4">Hoạt động gần đây</h2>
          <div className="space-y-3">
            {activities.length === 0 && (
              <p className="text-sm text-muted-foreground py-6 text-center">
                Chưa có hoạt động.
              </p>
            )}
            {activities.map((a) => (
              <div key={a.id} className="flex items-start gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-foreground">
                    <span className="font-medium">{a.userName}</span>{" "}
                    <span className="text-muted-foreground">— {truncate(a.action || "", 24)}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(a.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}