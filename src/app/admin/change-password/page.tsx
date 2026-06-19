import ChangePasswordForm from "./change-password-form";

export const metadata = { title: "Đổi mật khẩu" };

export default function ChangePasswordPage() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Đổi mật khẩu</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Cập nhật mật khẩu mới để bảo mật tài khoản
        </p>
      </div>
      <div className="card p-6">
        <ChangePasswordForm />
      </div>
    </div>
  );
}