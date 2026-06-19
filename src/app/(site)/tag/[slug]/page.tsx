import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Tag as TagIcon } from "lucide-react";
import type { Metadata } from "next";
import { PostService } from "@/services/post.service";
import { TagService } from "@/services/tag.service";
import { formatDate, truncate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = await TagService.getBySlug(slug);
  if (!tag) return { title: "Không tìm thấy thẻ" };
  return {
    title: `Thẻ: ${tag.name}`,
    description: `Tất cả bài viết với thẻ ${tag.name}`,
  };
}

export default async function TagPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page } = await searchParams;

  const tag = await TagService.getBySlug(slug);
  if (!tag) notFound();

  // Tag page: lấy tất cả bài viết published, lọc theo tag (đơn giản: list tất cả)
  const data = await PostService.list({
    page: page ? Number(page) : 1,
    limit: 9,
    onlyPublished: true,
  });

  // Lọc bài viết có tag id
  const items = data.items.filter((p) =>
    p.tags?.some((t) => t.id === tag.id)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <TagIcon className="h-4 w-4" />
          <span>Thẻ</span>
        </div>
        <h1 className="text-3xl font-bold">{tag.name}</h1>
        <p className="text-sm text-muted-foreground mt-2">
          {items.length} bài viết
        </p>
      </header>

      {items.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <TagIcon className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p>Chưa có bài viết nào với thẻ này.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p) => (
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
                      <TagIcon className="h-12 w-12" />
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
    </div>
  );
}