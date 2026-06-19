import { NextRequest } from "next/server";
import { UserService } from "@/services/user.service";
import { createUserSchema, paginationSchema } from "@/validations";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  created,
  forbidden,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

/** GET /api/users — paginated list (Admin only). */
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.includes("Admin"))
      return forbidden("Bạn không có quyền xem danh sách người dùng");

    const url = new URL(req.url);
    const parsed = paginationSchema.safeParse(
      Object.fromEntries(url.searchParams)
    );
    if (!parsed.success) return badRequest("Tham số không hợp lệ");

    const data = await UserService.list({
      page: parsed.data.page,
      limit: parsed.data.limit,
      q: parsed.data.q,
      status: parsed.data.status,
    });
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy danh sách người dùng", e);
  }
}

/** POST /api/users — create a new user (Admin only). */
export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.includes("Admin"))
      return forbidden("Bạn không có quyền tạo người dùng");

    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success)
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );

    const data = await UserService.create(parsed.data);
    return created(data, "Tạo người dùng thành công");
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Lỗi tạo người dùng";
    // Known business errors (duplicate email) -> 400
    if (msg.includes("Email")) return badRequest(msg);
    return serverError("Lỗi tạo người dùng", e instanceof Error ? e : undefined);
  }
}