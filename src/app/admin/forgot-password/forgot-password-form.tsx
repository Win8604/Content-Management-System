"use client";

import { useState } from "react";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [devToken, setDevToken] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Gửi yêu cầu thất bại");
        setLoading(false);
        return;
      }
      setDone(true);
      setDevToken(data.data?.devToken ?? null);
    } catch {
      setError("Lỗi kết nối, vui lòng thử lại");
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto" />
        <p className="text-sm">
          Nếu email tồn tại trong hệ thống, hướng dẫn đặt lại mật khẩu đã được
          gửi. Vui lòng kiểm tra hộp thư của bạn.
        </p>
        {devToken && (
          <div className="rounded-md bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 p-3 text-left text-xs space-y-2">
            <p className="font-semibold">
              🔧 Chế độ phát triển (chưa cấu hình SMTP):
            </p>
            <p>Token đặt lại mật khẩu của bạn:</p>
            <p className="font-mono break-all bg-white/50 dark:bg-black/20 px-2 py-1 rounded">
              {devToken}
            </p>
            <Link
              href={`/admin/reset-password?token=${devToken}`}
              className="inline-block text-primary hover:underline font-medium"
            >
              → Mở trang đặt lại mật khẩu
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-destructive/10 text-destructive text-sm px-3 py-2">
          {error}
        </div>
      )}
      <div className="space-y-2">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="input"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          autoFocus
        />
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        Gửi yêu cầu
      </button>
    </form>
  );
}