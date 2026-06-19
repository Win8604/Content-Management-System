import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Eye, User, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { PostService } from "@/services/post.service";
import { formatDate } from "@/lib/utils";
import ShareButtons from "@/components/site/share-buttons";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getRelatedPosts(categoryId: string | null, excludeId: string) {
  if (!categoryId) return [];
  const data = await PostService.list({
    page: 1,
    limit: 4,
    categoryId,
    onlyPublished: true,
  });
  return data.items.filter((p) => p.id !== excludeId).slice(0, 3);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await PostService.getBySlug(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.summary || "";
  const image = post.thumbnail;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: `/blog/${post.slug}`,
      images: image ? [{ url: image }] : undefined,
      publishedTime: post.publishedAt || undefined,
      authors: post.author?.name ? [post.author.name] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await PostService.getBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.category?.id || null, post.id);

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại Blog
      </Link>

      <header className="mb-8">
        {post.category && (
          <Link
            href={`/category/${post.category.slug}`}
            className="badge bg-primary/10 text-primary border-primary/20 mb-3"
          >
            {post.category.name}
          </Link>
        )}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
          {post.title}
        </h1>
        {post.summary && (
          <p className="mt-4 text-lg text-muted-foreground">{post.summary}</p>
        )}
        <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {post.author?.name || "Admin"}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" />
              {post.viewCount} lượt xem
            </span>
          </div>
          <ShareButtons title={post.title} />
        </div>
      </header>

      {post.thumbnail && (
        <div className="aspect-video rounded-xl overflow-hidden mb-8 bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-primary prose-img:rounded-lg"
        dangerouslySetInnerHTML={{ __html: post.content || "" }}
      />

      {post.tags && post.tags.length > 0 && (
        <div className="mt-8 pt-6 border-t flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-muted-foreground">Thẻ:</span>
          {post.tags.map((t) => (
            <Link
              key={t.id}
              href={`/tag/${t.slug}`}
              className="badge hover:bg-accent"
            >
              {t.name}
            </Link>
          ))}
        </div>
      )}

      {related.length > 0 && (
        <section className="mt-12 pt-8 border-t">
          <h2 className="text-xl font-bold mb-6">Bài viết liên quan</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/blog/${r.slug}`}
                className="card overflow-hidden group"
              >
                <div className="aspect-video bg-muted overflow-hidden">
                  {r.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={r.thumbnail}
                      alt={r.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : null}
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}