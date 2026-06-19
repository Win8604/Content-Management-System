import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ForgotPasswordForm from "./forgot-password-form";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = { title: "Quên mật khẩu" };

export default async function ForgotPasswordPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-primary/5 via-background to-muted p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 rounded-xl bg-primary text-primary-foreground items-center justify-center font-bold text-2xl mb-4">
            C
          </div>
          <h1 className="text-2xl font-bold">Quên mật khẩu</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Nhập email để nhận hướng dẫn đặt lại mật khẩu
          </p>
        </div>

        <div className="card p-6">
          <ForgotPasswordForm />
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}