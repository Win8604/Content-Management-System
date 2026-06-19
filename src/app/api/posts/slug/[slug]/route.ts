import { NextRequest } from "next/server";
import { PostService } from "@/services/post.service";
import { notFound, ok, serverError } from "@/lib/api-response";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { slug } = await params;
    const post = await PostService.getBySlug(slug, true);
    if (!post || post.status !== "published") {
      return notFound("Không tìm thấy bài viết");
    }
    return ok(post);
  } catch (e) {
    return serverError("Lỗi lấy bài viết", e);
  }
}