import { NextRequest } from "next/server";
import { PostService } from "@/services/post.service";
import { postSchema, paginationSchema } from "@/validations";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  created,
  forbidden,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const parsed = paginationSchema.safeParse(
      Object.fromEntries(url.searchParams)
    );
    if (!parsed.success) return badRequest("Tham số không hợp lệ");

    const session = await getSession();
    const isAdmin = !!session;

    const data = await PostService.list({
      page: parsed.data.page,
      limit: parsed.data.limit,
      q: parsed.data.q,
      status: isAdmin ? parsed.data.status : undefined,
      categoryId: url.searchParams.get("categoryId") || undefined,
      onlyPublished: !isAdmin,
    });
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy danh sách bài viết", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor", "Author"].includes(r)))
      return forbidden("Bạn không có quyền tạo bài viết");

    const body = await req.json();
    const parsed = postSchema.safeParse(body);
    if (!parsed.success)
      return badRequest("Dữ liệu không hợp lệ", parsed.error.flatten().fieldErrors);

    const data = await PostService.create({
      ...parsed.data,
      authorId: session.userId,
    });
    return created(data, "Tạo bài viết thành công");
  } catch (e) {
    return serverError("Lỗi tạo bài viết", e);
  }
}