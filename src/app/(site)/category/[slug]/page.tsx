import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, FolderTree } from "lucide-react";
import type { Metadata } from "next";
import { PostService } from "@/services/post.service";
import { CategoryService } from "@/services/category.service";
import { formatDate, truncate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = await CategoryService.getBySlug(slug);
  if (!cat) return { title: "Không tìm thấy danh mục" };
  return {
    title: cat.name,
    description: cat.description || `Tất cả bài viết trong ${cat.name}`,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page } = await searchParams;

  const category = await CategoryService.getBySlug(slug);
  if (!category) notFound();

  const data = await PostService.list({
    page: page ? Number(page) : 1,
    limit: 9,
    categoryId: category.id,
    onlyPublished: true,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <FolderTree className="h-4 w-4" />
          <span>Danh mục</span>
        </div>
        <h1 className="text-3xl font-bold">{category.name}</h1>
        {category.description && (
          <p className="text-muted-foreground mt-2 max-w-2xl">
            {category.description}
          </p>
        )}
        <p className="text-sm text-muted-foreground mt-2">
          {data.total} bài viết
        </p>
      </header>

      {data.items.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <FolderTree className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>Chưa có bài viết nào trong danh mục này.</p>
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-muted-foreground/40">
                      <FolderTree className="h-12 w-12" />
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-5">
                <Link href={`/blog/${p.slug}`}>
                  <h2 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {p.title}
                  </h2>
                </Link>
                {p.summary && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {truncate(p.summary, 120)}
                  </p>
                )}
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{p.author?.name || "Admin"}</span>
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
              href={`/category/${slug}?page=${i + 1}`}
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