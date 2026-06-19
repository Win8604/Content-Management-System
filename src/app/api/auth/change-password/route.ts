import { NextRequest } from "next/server";
import { AuthService, AuthError } from "@/services/auth.service";
import { changePasswordSchema } from "@/validations";
import { badRequest, ok, serverError, unauthorized } from "@/lib/api-response";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized("Vui lòng đăng nhập");

    const body = await req.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );
    }

    await AuthService.changePassword(
      session,
      parsed.data.currentPassword,
      parsed.data.password
    );
    return ok(null, "Đổi mật khẩu thành công.");
  } catch (e) {
    if (e instanceof AuthError) {
      return unauthorized(e.message);
    }
    return serverError(
      "Lỗi đổi mật khẩu",
      e instanceof Error ? e : undefined
    );
  }
}