import { NextRequest } from "next/server";
import { TagService } from "@/services/tag.service";
import { tagSchema, paginationSchema } from "@/validations";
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
    const parsed = paginationSchema.omit({ status: true }).safeParse(
      Object.fromEntries(url.searchParams)
    );
    if (!parsed.success) return badRequest("Tham số không hợp lệ");

    const data = await TagService.list({
      page: parsed.data.page,
      limit: parsed.data.limit,
      q: parsed.data.q,
    });
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy danh sách thẻ", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor", "Author"].includes(r)))
      return forbidden("Bạn không có quyền tạo thẻ");

    const body = await req.json();
    const parsed = tagSchema.safeParse(body);
    if (!parsed.success)
      return badRequest("Dữ liệu không hợp lệ", parsed.error.flatten().fieldErrors);

    const data = await TagService.create(parsed.data);
    return created(data, "Tạo thẻ thành công");
  } catch (e) {
    return serverError("Lỗi tạo thẻ", e);
  }
}