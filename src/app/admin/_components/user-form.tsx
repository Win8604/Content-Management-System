"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import type { PublicRole } from "@/types";

interface Props {
  mode: "create" | "edit";
  roles: PublicRole[];
  initial?: {
    id?: string;
    name?: string;
    email?: string;
    status?: string;
    roleIds?: string[];
  };
}

const STATUS_OPTIONS = [
  { value: "active", label: "Hoạt động" },
  { value: "inactive", label: "Không hoạt động" },
  { value: "blocked", label: "Bị khóa" },
];

export default function UserForm({ mode, roles, initial }: Props) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name || "");
  const [email, setEmail] = useState(initial?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(initial?.status || "active");
  const [selectedRoles, setSelectedRoles] = useState<string[]>(
    initial?.roleIds || []
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function toggleRole(id: string) {
    setSelectedRoles((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Validate password on create.
    if (mode === "create" && password.length < 6) {
      setError("Mật khẩu tối thiểu 6 ký tự");
      return;
    }

    setLoading(true);
    const payload: Record<string, unknown> = {
      name,
      email,
      roleIds: selectedRoles,
      status,
    };
    if (password) payload.password = password;

    try {
      const url =
        mode === "create" ? "/api/users" : `/api/users/${initial?.id}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Lỗi lưu người dùng");
        setLoading(false);
        return;
      }
      router.push("/admin/users");
      router.refresh();
    } catch {
      setError("Lỗi kết nối");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <div className="rounded-md bg-destructive/10 text-destructive text-sm px-3 py-2">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label className="label">Họ và tên *</label>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={2}
          placeholder="Nguyễn Văn A"
        />
      </div>

      <div className="space-y-2">
        <label className="label">Email *</label>
        <input
          type="email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="user@example.com"
          autoComplete="email"
        />
      </div>

      <div className="space-y-2">
        <label className="label">
          Mật khẩu {mode === "create" ? "*" : "(để trống nếu không đổi)"}
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="input pr-10"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={mode === "create"}
            minLength={6}
            placeholder="••••••••"
            autoComplete={mode === "create" ? "new-password" : "current-password"}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            tabIndex={-1}
          >
            {showPassword ? "Ẩn" : "Hiện"}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="label">Trạng thái</label>
        <select
          className="input"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="label">Vai trò</label>
        <div className="flex flex-wrap gap-3">
          {roles.map((role) => (
            <label
              key={role.id}
              className={`flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                selectedRoles.includes(role.id)
                  ? "border-primary bg-primary/5"
                  : "hover:bg-accent"
              }`}
            >
              <input
                type="checkbox"
                checked={selectedRoles.includes(role.id)}
                onChange={() => toggleRole(role.id)}
                className="h-4 w-4"
              />
              <span className="text-sm font-medium">{role.name}</span>
            </label>
          ))}
          {roles.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Chưa có vai trò nào trong hệ thống.
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {mode === "create" ? "Tạo mới" : "Cập nhật"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-outline"
        >
          Hủy
        </button>
      </div>
    </form>
  );
}