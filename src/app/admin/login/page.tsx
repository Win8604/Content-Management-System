import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LoginForm from "./login-form";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Đăng nhập" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/admin");

  const { redirect: redirectTo } = await searchParams;

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-primary/5 via-background to-muted p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 rounded-xl bg-primary text-primary-foreground items-center justify-center font-bold text-2xl mb-4">
            C
          </div>
          <h1 className="text-2xl font-bold">CMS Quản Lý Nội Dung</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Đăng nhập vào trang quản trị
          </p>
        </div>

        <div className="card p-6">
          <LoginForm redirectTo={redirectTo} />

          {process.env.NODE_ENV !== "production" && (
            <div className="mt-6 pt-6 border-t text-center text-sm text-muted-foreground">
              <p className="text-xs">
                Tài khoản quản trị được cấp bởi hệ thống.
              </p>
              <p className="font-mono mt-1 text-xs text-amber-600 dark:text-amber-400">
                admin@cms.local / password123
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}