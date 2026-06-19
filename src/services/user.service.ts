import { UserRepository } from "@/repositories/user.repository";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { serialize } from "@/lib/utils";
import type { Paginated, PublicUser, PublicRole } from "@/types";

function normalizeRoles(roles: any[]): string[] {
  if (!Array.isArray(roles)) return [];
  return roles
    .map((r: any) => (typeof r === "string" ? r : r?.role?.name || r?.name))
    .filter(Boolean) as string[];
}

function roleIds(roles: any[]): string[] {
  if (!Array.isArray(roles)) return [];
  return roles
    .map((r: any) => (r?.roleId ?? r?.role?.id)?.toString())
    .filter(Boolean) as string[];
}

/** Public-safe user (no password hash). */
function toPublic(u: any): PublicUser {
  return {
    id: u.id.toString(),
    name: u.name,
    email: u.email,
    avatar: u.avatar || null,
    status: u.status || "active",
    roles: normalizeRoles(u.roles),
    roleIds: roleIds(u.roles),
    createdAt: u.createdAt ? new Date(u.createdAt).toISOString() : undefined,
  };
}

export const UserService = {
  /** Paginated list of users (admin). */
  async list(params: { page?: number; limit?: number; q?: string; status?: string }) {
    const page = params.page || 1;
    const limit = params.limit || 12;
    const { items, total } = await UserRepository.findMany({
      page,
      limit,
      q: params.q,
    });
    const result: Paginated<PublicUser> = {
      items: items.map(toPublic),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
    return result;
  },

  /** Get all available roles (for the user form checkboxes). */
  async listRoles(): Promise<PublicRole[]> {
    const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
    return roles.map((r) => ({ id: r.id.toString(), name: r.name }));
  },

  async getById(id: string) {
    const u = await UserRepository.findById(BigInt(id));
    return u ? toPublic(u) : null;
  },

  async create(input: {
    name: string;
    email: string;
    password: string;
    roleIds?: string[];
    status?: string;
  }) {
    // Prevent duplicate email.
    const existing = await UserRepository.findByEmail(input.email);
    if (existing) throw new Error("Email đã được sử dụng");

    const passwordHash = await hashPassword(input.password);
    const user = await UserRepository.create({
      name: input.name,
      email: input.email,
      password: passwordHash,
      roleIds: input.roleIds,
      status: input.status,
    });
    return toPublic(user);
  },

  async update(
    id: string,
    input: Partial<{
      name: string;
      email: string;
      password: string;
      roleIds: string[];
      status: string;
    }>
  ) {
    // If email is changing, ensure uniqueness.
    if (input.email) {
      const existing = await UserRepository.findByEmail(input.email);
      if (existing && existing.id.toString() !== id)
        throw new Error("Email đã được sử dụng");
    }

    const data: any = { ...input };
    if (input.password) {
      data.password = await hashPassword(input.password);
    } else {
      delete data.password;
    }

    const user = await UserRepository.update(BigInt(id), data);
    return toPublic(user);
  },

  async remove(id: string, currentUserId?: string) {
    // Prevent self-deletion.
    if (currentUserId && currentUserId === id) {
      throw new Error("Không thể xóa chính bạn");
    }
    await UserRepository.delete(BigInt(id));
  },

  async count(): Promise<number> {
    return UserRepository.count();
  },
};

// Re-export for backward compatibility with any direct imports.
export { serialize };