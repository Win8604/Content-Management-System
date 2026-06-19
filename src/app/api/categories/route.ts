import { NextRequest } from "next/server";
import { CategoryService } from "@/services/category.service";
import { categorySchema, paginationSchema } from "@/validations";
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
    const params = {
      page: parsed.data.page,
      limit: parsed.data.limit,
      q: parsed.data.q,
      status: isAdmin ? parsed.data.status : "active",
    };
    const data = isAdmin
      ? await CategoryService.list(params)
      : { items: await CategoryService.listPublic(), total: 0, page: 1, limit: 100, totalPages: 1 };
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy danh sách danh mục", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor"].includes(r)))
      return forbidden("Bạn không có quyền tạo danh mục");

    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success)
      return badRequest("Dữ liệu không hợp lệ", parsed.error.flatten().fieldErrors);

    const data = await CategoryService.create(parsed.data);
    return created(data, "Tạo danh mục thành công");
  } catch (e) {
    return serverError("Lỗi tạo danh mục", e);
  }
}