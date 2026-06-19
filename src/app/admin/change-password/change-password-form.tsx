"use client";

import { useState } from "react";
import { Loader2, Eye, EyeOff, CheckCircle2, KeyRound } from "lucide-react";

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }
    if (password.length < 6) {
      setError("Mật khẩu mới tối thiểu 6 ký tự");
      return;
    }
    if (currentPassword === password) {
      setError("Mật khẩu mới phải khác mật khẩu hiện tại");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, password, confirmPassword }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Đổi mật khẩu thất bại");
        setLoading(false);
        return;
      }
      setSuccess(true);
      setCurrentPassword("");
      setPassword("");
      setConfirmPassword("");
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setError("Lỗi kết nối, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-destructive/10 text-destructive text-sm px-3 py-2">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-md bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-200 text-sm px-3 py-2 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Đổi mật khẩu thành công!
        </div>
      )}
      <div className="space-y-2">
        <label className="label" htmlFor="currentPassword">
          Mật khẩu hiện tại
        </label>
        <div className="relative">
          <input
            id="currentPassword"
            type={showPassword ? "text" : "password"}
            className="input pr-10"
            placeholder="••••••••"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            autoComplete="current-password"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="password">
          Mật khẩu mới
        </label>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          className="input"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
        <p className="text-xs text-muted-foreground">
          Tối thiểu 6 ký tự
        </p>
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="confirmPassword">
          Xác nhận mật khẩu mới
        </label>
        <input
          id="confirmPassword"
          type={showPassword ? "text" : "password"}
          className="input"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <KeyRound className="h-4 w-4" />
        )}
        Cập nhật mật khẩu
      </button>
    </form>
  );
}