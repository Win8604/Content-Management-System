import { NextRequest } from "next/server";
import { AuthService } from "@/services/auth.service";
import { forgotPasswordSchema } from "@/validations";
import { badRequest, ok, serverError } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(
        "Dữ liệu không hợp lệ",
        parsed.error.flatten().fieldErrors
      );
    }

    const res = await AuthService.forgotPassword(parsed.data.email);
    // In dev, echo the reset token so the user can test without SMTP.
    return ok(
      { devToken: res.devToken },
      "Nếu email tồn tại, hướng dẫn đặt lại mật khẩu đã được gửi."
    );
  } catch (e) {
    return serverError("Lỗi gửi yêu cầu", e instanceof Error ? e : undefined);
  }
}