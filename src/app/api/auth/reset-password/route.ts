import { NextRequest } from "next/server";
import { AuthService, AuthError } from "@/services/auth.service";
import { resetPasswordSchema } from "@/validations";
import { badRequest, ok, serverError, unauthorized } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = resetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );
    }

    await AuthService.resetPassword(parsed.data.token, parsed.data.password);
    return ok(null, "Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.");
  } catch (e) {
    if (e instanceof AuthError) {
      return unauthorized(e.message);
    }
    return serverError("Lỗi đặt lại mật khẩu", e instanceof Error ? e : undefined);
  }
}