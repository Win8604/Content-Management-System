import { NextRequest } from "next/server";
import { PostService } from "@/services/post.service";
import { postSchema } from "@/validations";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  forbidden,
  notFound,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const data = await PostService.getById(id);
    if (!data) return notFound("Không tìm thấy bài viết");
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy bài viết", e);
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor", "Author"].includes(r)))
      return forbidden("Bạn không có quyền cập nhật bài viết");

    const { id } = await params;
    const existing = await PostService.getById(id);
    if (!existing) return notFound("Không tìm thấy bài viết");

    // Author can only edit their own posts; Admin/Editor can edit any
    if (
      session.roles.includes("Author") &&
      !session.roles.some((r) => ["Admin", "Editor"].includes(r)) &&
      existing.author?.id !== session.userId
    ) {
      return forbidden("Bạn chỉ có thể sửa bài viết của mình");
    }

    const body = await req.json();
    const parsed = postSchema.partial().safeParse(body);
    if (!parsed.success)
      return badRequest("Dữ liệu không hợp lệ", parsed.error.flatten().fieldErrors);

    const data = await PostService.update(id, parsed.data);
    return ok(data, "Cập nhật bài viết thành công");
  } catch (e) {
    return serverError("Lỗi cập nhật bài viết", e);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor", "Author"].includes(r)))
      return forbidden("Bạn không có quyền xóa bài viết");

    const { id } = await params;
    const existing = await PostService.getById(id);
    if (!existing) return notFound("Không tìm thấy bài viết");

    if (
      session.roles.includes("Author") &&
      !session.roles.some((r) => ["Admin", "Editor"].includes(r)) &&
      existing.author?.id !== session.userId
    ) {
      return forbidden("Bạn chỉ có thể xóa bài viết của mình");
    }

    await PostService.remove(id);
    return ok(null, "Xóa bài viết thành công");
  } catch (e) {
    return serverError("Lỗi xóa bài viết", e);
  }
}