import { prisma } from "@/lib/prisma";
import type { Category } from "@prisma/client";
import { slugify } from "@/lib/utils";

async function ensureUniqueSlug(
  slug: string,
  excludeId?: bigint
): Promise<string> {
  let candidate = slug;
  let i = 1;
  while (true) {
    const existing = await prisma.category.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || (excludeId && existing.id === excludeId)) return candidate;
    candidate = `${slug}-${i++}`;
  }
}

export const CategoryRepository = {
  async findMany(params: {
    page: number;
    limit: number;
    q?: string;
    status?: string;
  }) {
    const { page, limit, q, status } = params;
    const where: any = {
      ...(q ? { name: { contains: q } } : {}),
      ...(status && status !== "all" ? { status } : {}),
    };
    const [items, total] = await Promise.all([
      prisma.category.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.category.count({ where }),
    ]);
    return { items, total };
  },

  async findPublic() {
    return prisma.category.findMany({
      where: { status: "active" },
      orderBy: { name: "asc" },
    });
  },

  async findById(id: bigint) {
    return prisma.category.findUnique({ where: { id } });
  },

  async findBySlug(slug: string) {
    return prisma.category.findUnique({ where: { slug } });
  },

  async create(input: {
    name: string;
    slug?: string;
    description?: string;
    status?: string;
  }): Promise<Category> {
    const slug = await ensureUniqueSlug(input.slug || slugify(input.name));
    return prisma.category.create({
      data: {
        name: input.name,
        slug,
        description: input.description || null,
        status: (input.status || "active") as any,
      },
    });
  },

  async update(
    id: bigint,
    input: Partial<{
      name: string;
      slug?: string;
      description?: string;
      status?: string;
    }>
  ): Promise<Category> {
    const data: any = {};
    if (input.name !== undefined) {
      data.name = input.name;
      if (!input.slug) data.slug = await ensureUniqueSlug(slugify(input.name), id);
    }
    if (input.slug !== undefined)
      data.slug = await ensureUniqueSlug(input.slug, id);
    if (input.description !== undefined)
      data.description = input.description || null;
    if (input.status !== undefined) data.status = input.status;
    return prisma.category.update({ where: { id }, data });
  },

  async delete(id: bigint): Promise<void> {
    await prisma.category.delete({ where: { id } });
  },

  async count(): Promise<number> {
    return prisma.category.count();
  },
};