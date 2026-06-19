import Link from "next/link";
import { Calendar, User, FolderTree } from "lucide-react";
import { PostService } from "@/services/post.service";
import { SettingService } from "@/services/setting.service";
import { formatDate, truncate } from "@/lib/utils";

export const metadata = { title: "Blog" };

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page, q } = await searchParams;
  const perPage = await SettingService.getNumber("posts_per_page", 9);
  const data = await PostService.list({
    page: page ? Number(page) : 1,
    limit: perPage > 0 ? perPage : 9,
    q,
    onlyPublished: true,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">
          {q ? `Kết quả: "${q}"` : "Blog"}
        </h1>
        <p className="text-muted-foreground mt-2">
          {q
            ? `${data.total} bài viết phù hợp`
            : "Tất cả bài viết mới nhất"}
        </p>
      </header>

      {data.items.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <FolderTree className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>Không có bài viết nào.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((p) => (
            <article key={p.id} className="card overflow-hidden group">
              <Link href={`/blog/${p.slug}`}>
                <div className="aspect-video bg-muted overflow-hidden">
                  {p.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-muted-foreground/40">
                      <FolderTree className="h-12 w-12" />
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-5">
                {p.category && (
                  <Link
                    href={`/category/${p.category.slug}`}
                    className="text-xs font-medium text-primary"
                  >
                    {p.category.name}
                  </Link>
                )}
                <Link href={`/blog/${p.slug}`}>
                  <h2 className="font-semibold mt-1 group-hover:text-primary transition-colors line-clamp-2">
                    {p.title}
                  </h2>
                </Link>
                {p.summary && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                    {truncate(p.summary, 120)}
                  </p>
                )}
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {p.author?.name || "Admin"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(p.publishedAt)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          {Array.from({ length: data.totalPages }).map((_, i) => (
            <Link
              key={i}
              href={`/blog?page=${i + 1}${q ? `&q=${q}` : ""}`}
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