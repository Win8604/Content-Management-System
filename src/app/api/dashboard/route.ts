import { DashboardService } from "@/services/dashboard.service";
import { getSession } from "@/lib/auth";
import { forbidden, ok, serverError, unauthorized } from "@/lib/api-response";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor"].includes(r)))
      return forbidden("Bạn không có quyền truy cập");

    const [stats, recentPosts, activities] = await Promise.all([
      DashboardService.getStats(),
      DashboardService.getRecentPosts(5),
      DashboardService.getRecentActivities(10),
    ]);
    return ok({ stats, recentPosts, activities });
  } catch (e) {
    return serverError("Lỗi lấy dữ liệu dashboard", e);
  }
}