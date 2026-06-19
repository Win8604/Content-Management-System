import { prisma } from "@/lib/prisma";
import type { Tag } from "@prisma/client";
import { slugify } from "@/lib/utils";

async function ensureUniqueSlug(slug: string, excludeId?: bigint): Promise<string> {
  let candidate = slug;
  let i = 1;
  while (true) {
    const existing = await prisma.tag.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || (excludeId && existing.id === excludeId)) return candidate;
    candidate = `${slug}-${i++}`;
  }
}

export const TagRepository = {
  async findMany(params: { page: number; limit: number; q?: string }) {
    const { page, limit, q } = params;
    const where = q ? { name: { contains: q } } : {};
    const [items, total] = await Promise.all([
      prisma.tag.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.tag.count({ where }),
    ]);
    return { items, total };
  },

  async findPublic() {
    return prisma.tag.findMany({ orderBy: { name: "asc" } });
  },

  async findById(id: bigint) {
    return prisma.tag.findUnique({ where: { id } });
  },

  async findBySlug(slug: string) {
    return prisma.tag.findUnique({ where: { slug } });
  },

  async create(input: { name: string; slug?: string }): Promise<Tag> {
    const slug = await ensureUniqueSlug(input.slug || slugify(input.name));
    return prisma.tag.create({ data: { name: input.name, slug } });
  },

  async update(
    id: bigint,
    input: Partial<{ name: string; slug?: string }>
  ): Promise<Tag> {
    const data: any = {};
    if (input.name !== undefined) data.name = input.name;
    if (input.slug !== undefined) {
      data.slug = await ensureUniqueSlug(input.slug, id);
    } else if (input.name) {
      data.slug = await ensureUniqueSlug(slugify(input.name), id);
    }
    return prisma.tag.update({ where: { id }, data });
  },

  async delete(id: bigint): Promise<void> {
    await prisma.tag.delete({ where: { id } });
  },

  async count(): Promise<number> {
    return prisma.tag.count();
  },
};