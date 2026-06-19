import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PostForm from "../../_components/post-form";

export const metadata = { title: "Tạo bài viết" };

export default function CreatePostPage() {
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
        <h1 className="text-2xl font-bold">Tạo bài viết mới</h1>
      </div>
      <PostForm mode="create" />
    </div>
  );
}