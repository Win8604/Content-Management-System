import { prisma } from "@/lib/prisma";

const userInclude = {
  roles: { include: { role: { select: { id: true, name: true } } } },
} as const;

export const UserRepository = {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: userInclude,
    });
  },

  async findById(id: bigint) {
    return prisma.user.findUnique({
      where: { id },
      include: userInclude,
    });
  },

  async findMany(params: { page: number; limit: number; q?: string }) {
    const { page, limit, q } = params;
    const where = q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
          ],
        }
      : {};
    const [items, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: userInclude,
      }),
      prisma.user.count({ where }),
    ]);
    return { items, total };
  },

  async create(input: {
    name: string;
    email: string;
    password: string;
    roleIds?: string[];
    status?: string;
  }) {
    return prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: input.password,
        status: (input.status as any) || "active",
        roles: input.roleIds?.length
          ? { create: input.roleIds.map((rid) => ({ roleId: BigInt(rid) })) }
          : undefined,
      },
      include: userInclude,
    });
  },

  async update(
    id: bigint,
    input: Partial<{
      name: string;
      email: string;
      password: string;
      roleIds?: string[];
      status?: string;
    }>
  ) {
    const data: any = {};
    if (input.name !== undefined) data.name = input.name;
    if (input.email !== undefined) data.email = input.email;
    if (input.password !== undefined) data.password = input.password;
    if (input.status !== undefined) data.status = input.status;

    if (input.roleIds !== undefined) {
      await prisma.userRole.deleteMany({ where: { userId: id } });
      if (input.roleIds.length) {
        data.roles = {
          create: input.roleIds.map((rid) => ({ roleId: BigInt(rid) })),
        };
      }
    }

    return prisma.user.update({ where: { id }, data, include: userInclude });
  },

  async updatePassword(id: bigint, passwordHash: string) {
    return prisma.user.update({
      where: { id },
      data: { password: passwordHash },
    });
  },

  async delete(id: bigint): Promise<void> {
    await prisma.user.delete({ where: { id } });
  },

  async count(): Promise<number> {
    return prisma.user.count();
  },
};