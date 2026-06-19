import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PostForm from "../../../_components/post-form";
import { PostService } from "@/services/post.service";

export const metadata = { title: "Sửa bài viết" };

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await PostService.getById(id);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/posts"
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại
        </Link>
        <h1 className="text-2xl font-bold">Sửa bài viết</h1>
        <p className="text-muted-foreground text-sm">{post.title}</p>
      </div>
      <PostForm
        mode="edit"
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          summary: post.summary || undefined,
          content: post.content || undefined,
          thumbnail: post.thumbnail || undefined,
          categoryId: post.category?.id,
          status: post.status,
          tagIds: post.tags?.map((t: any) => t.id),
        }}
      />
    </div>
  );
}