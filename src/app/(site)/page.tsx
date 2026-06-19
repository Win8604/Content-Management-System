import Link from "next/link";
import { Calendar, FolderTree, Eye, ArrowRight } from "lucide-react";
import { PostService } from "@/services/post.service";
import { CategoryService } from "@/services/category.service";
import { formatDate, truncate } from "@/lib/utils";

export default async function HomePage() {
  const [postsData, categories] = await Promise.all([
    PostService.list({ page: 1, limit: 6, onlyPublished: true }),
    CategoryService.listPublic(),
  ]);

  const featured = postsData.items[0];
  const rest = postsData.items.slice(1);

  return (
    <div>
      {/* Hero */}
      {featured && (
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-muted">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                {featured.category && (
                  <Link
                    href={`/category/${featured.category.slug}`}
                    className="badge bg-primary/10 text-primary border-primary/20 mb-4"
                  >
                    {featured.category.name}
                  </Link>
                )}
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                  {featured.title}
                </h1>
                {featured.summary && (
                  <p className="mt-4 text-lg text-muted-foreground">
                    {truncate(featured.summary, 160)}
                  </p>
                )}
                <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                  {featured.author && <span>{featured.author.name}</span>}
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(featured.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {featured.viewCount}
                  </span>
                </div>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="btn btn-primary mt-8"
                >
                  Đọc tiếp
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              {featured.thumbnail && (
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Categories */}
        {categories.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <FolderTree className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Danh mục</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/category/${c.slug}`}
                  className="card px-4 py-3 hover:border-primary transition-colors"
                >
                  <span className="font-medium">{c.name}</span>
                  {c.description && (
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      {truncate(c.description, 40)}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Latest posts */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Bài viết mới</h2>
            <Link
              href="/blog"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              Xem tất cả <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {rest.length === 0 ? (
            <p className="text-muted-foreground text-center py-12">
              Chưa có bài viết nào.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((p) => (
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
                      <h3 className="font-semibold mt-1 group-hover:text-primary transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                    </Link>
                    {p.summary && (
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                        {p.summary}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{p.author?.name || "Admin"}</span>
                      <span>{formatDate(p.publishedAt)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}