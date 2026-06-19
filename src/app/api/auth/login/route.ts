import { NextRequest } from "next/server";
import { AuthService, AuthError } from "@/services/auth.service";
import { loginSchema } from "@/validations";
import { badRequest, ok, serverError, unauthorized } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );
    }

    const user = await AuthService.login(parsed.data.email, parsed.data.password);
    return ok(user, "Đăng nhập thành công");
  } catch (e) {
    if (e instanceof AuthError) {
      return unauthorized(e.message);
    }
    return serverError("Lỗi đăng nhập", e instanceof Error ? e : undefined);
  }
}