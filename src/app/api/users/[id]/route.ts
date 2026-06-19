import { NextRequest } from "next/server";
import { UserService } from "@/services/user.service";
import { updateUserSchema } from "@/validations";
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

/** GET /api/users/:id — get a single user (Admin only). */
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.includes("Admin"))
      return forbidden("Bạn không có quyền xem người dùng");

    const { id } = await params;
    const data = await UserService.getById(id);
    if (!data) return notFound("Không tìm thấy người dùng");
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy người dùng", e);
  }
}

/** PUT /api/users/:id — update a user (Admin only). */
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.includes("Admin"))
      return forbidden("Bạn không có quyền cập nhật người dùng");

    const { id } = await params;
    const body = await req.json();
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success)
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );

    const existing = await UserService.getById(id);
    if (!existing) return notFound("Không tìm thấy người dùng");

    const data = await UserService.update(id, parsed.data);
    return ok(data, "Cập nhật người dùng thành công");
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Lỗi cập nhật người dùng";
    if (msg.includes("Email")) return badRequest(msg);
    return serverError("Lỗi cập nhật người dùng", e instanceof Error ? e : undefined);
  }
}

/** DELETE /api/users/:id — delete a user (Admin only). */
export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.includes("Admin"))
      return forbidden("Bạn không có quyền xóa người dùng");

    const { id } = await params;
    const existing = await UserService.getById(id);
    if (!existing) return notFound("Không tìm thấy người dùng");

    await UserService.remove(id, session.userId);
    return ok(null, "Xóa người dùng thành công");
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Lỗi xóa người dùng";
    if (msg.includes("Không thể xóa chính bạn")) return badRequest(msg);
    return serverError("Lỗi xóa người dùng", e instanceof Error ? e : undefined);
  }
}