import { prisma } from "@/lib/prisma";
import { UserRepository } from "@/repositories/user.repository";
import { hashPassword, verifyPassword } from "@/lib/password";
import { signSessionToken, setSessionCookie } from "@/lib/auth";
import type { PublicUser } from "@/types";
import type { SessionPayload } from "@/lib/auth";

const RESET_TOKEN_TTL_MINUTES = 30;

function randomToken(): string {
  return (
    Math.random().toString(36).slice(2) +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2)
  );
}

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

function normalizeRoles(roles: any): string[] {
  if (!roles || !Array.isArray(roles)) return ["Author"];
  return roles
    .map((r: any) => (typeof r === "string" ? r : r?.role?.name || r?.name))
    .filter(Boolean) as string[];
}

export const AuthService = {
  async login(
    email: string,
    password: string
  ): Promise<{ user: PublicUser; token: string }> {
    const user = await UserRepository.findByEmail(email);
    if (!user) throw new AuthError("Email hoặc mật khẩu không đúng");
    if (user.status !== "active")
      throw new AuthError("Tài khoản đã bị khóa");

    const ok = await verifyPassword(password, user.password);
    if (!ok) throw new AuthError("Email hoặc mật khẩu không đúng");

    const roles = normalizeRoles((user as any).roles);
    const payload = {
      userId: user.id.toString(),
      email: user.email,
      name: user.name,
      roles,
    };
    const token = await signSessionToken(payload);
    await setSessionCookie(payload);

    const safeUser: PublicUser = {
      id: user.id.toString(),
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      roles,
    };

    return { user: safeUser, token };
  },

  /**
   * Forgot password: create a reset token (and log it since SMTP may be absent).
   * Returns the token in dev for convenience.
   */
  async forgotPassword(email: string): Promise<{ sent: boolean; devToken?: string }> {
    const user = await UserRepository.findByEmail(email);
    // Don't leak whether the email exists.
    if (!user) return { sent: true };

    const token = randomToken();
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000);

    await prisma.passwordReset.create({
      data: { email, token, expiresAt },
    });

    // In production integrate SMTP here. For now, log + return dev token.
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.log(`[forgot-password] Reset link: /admin/reset-password?token=${token}`);
      return { sent: true, devToken: token };
    }
    return { sent: true };
  },

  /** Reset password using a valid, non-expired token. */
  async resetPassword(token: string, password: string): Promise<void> {
    const record = await prisma.passwordReset.findFirst({
      where: { token },
      orderBy: { createdAt: "desc" },
    });
    if (!record) throw new AuthError("Token không hợp lệ");
    if (record.expiresAt < new Date())
      throw new AuthError("Token đã hết hạn");

    const user = await UserRepository.findByEmail(record.email);
    if (!user) throw new AuthError("Tài khoản không tồn tại");

    const passwordHash = await hashPassword(password);
    await UserRepository.updatePassword(user.id, passwordHash);

    // Invalidate all tokens for this email.
    await prisma.passwordReset.deleteMany({ where: { email: record.email } });
  },

  /** Change password for the currently authenticated user. */
  async changePassword(
    session: SessionPayload,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const user = await UserRepository.findById(BigInt(session.userId));
    if (!user) throw new AuthError("Tài khoản không tồn tại");

    const ok = await verifyPassword(currentPassword, user.password);
    if (!ok) throw new AuthError("Mật khẩu hiện tại không đúng");

    const passwordHash = await hashPassword(newPassword);
    await UserRepository.updatePassword(user.id, passwordHash);
  },
};
