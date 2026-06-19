import { prisma } from "@/lib/prisma";
import { PostService } from "./post.service";

export const DashboardService = {
  async getStats() {
    const [users, posts, publishedPosts, categories, tags, comments, drafts, pendingComments] =
      await Promise.all([
        prisma.user.count(),
        prisma.post.count(),
        prisma.post.count({ where: { status: "published" } }),
        prisma.category.count(),
        prisma.tag.count(),
        prisma.comment.count(),
        prisma.post.count({ where: { status: "draft" } }),
        prisma.comment.count({ where: { status: "pending" } }),
      ]);

    return {
      users,
      posts,
      publishedPosts,
      drafts,
      categories,
      tags,
      comments,
      pendingComments,
    };
  },

  async getRecentPosts(limit = 5) {
    return PostService.recent(limit);
  },

  async getRecentActivities(limit = 10) {
    const logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { user: { select: { name: true, email: true } } },
    });
    return logs.map((l) => ({
      id: l.id.toString(),
      action: l.action,
      module: l.moduleName,
      userName: l.user?.name || "System",
      createdAt: l.createdAt.toISOString(),
    }));
  },
};