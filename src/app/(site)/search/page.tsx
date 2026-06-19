import Link from "next/link";
import { Search, Calendar } from "lucide-react";
import { PostService } from "@/services/post.service";
import { formatDate, truncate } from "@/lib/utils";

export const metadata = { title: "Tìm kiếm" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q, page } = await searchParams;

  const data = q
    ? await PostService.list({
        page: page ? Number(page) : 1,
        limit: 10,
        q,
        onlyPublished: true,
      })
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Search className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Tìm kiếm</h1>
      </div>

      {!q ? (
        <div className="text-center py-16 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>Nhập từ khóa để tìm kiếm bài viết.</p>
        </div>
      ) : data!.items.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>
            Không tìm thấy bài viết nào với từ khóa{" "}
            <span className="font-semibold text-foreground">&ldquo;{q}&rdquo;</span>.
          </p>
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6">
            Tìm thấy <span className="font-semibold text-foreground">{data!.total}</span>{" "}
            kết quả cho{" "}
            <span className="font-semibold text-foreground">&ldquo;{q}&rdquo;</span>
          </p>
          <div className="space-y-4">
            {data!.items.map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.slug}`}
                className="card p-5 block hover:border-primary transition-colors group"
              >
                {p.category && (
                  <span className="text-xs font-medium text-primary">
                    {p.category.name}
                  </span>
                )}
                <h2 className="font-semibold text-lg mt-1 group-hover:text-primary transition-colors">
                  {p.title}
                </h2>
                {p.summary && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {truncate(p.summary, 160)}
                  </p>
                )}
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.author?.name || "Admin"}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(p.publishedAt)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}