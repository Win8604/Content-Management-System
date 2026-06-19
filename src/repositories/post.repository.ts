import { prisma } from "@/lib/prisma";
import type { Post } from "@prisma/client";
import { slugify } from "@/lib/utils";

const postInclude = {
  category: true,
  author: { select: { id: true, name: true, avatar: true } },
  tags: { include: { tag: true } },
} as const;

async function ensureUniqueSlug(slug: string, excludeId?: bigint): Promise<string> {
  let candidate = slug;
  let i = 1;
  while (true) {
    const existing = await prisma.post.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || (excludeId && existing.id === excludeId)) return candidate;
    candidate = `${slug}-${i++}`;
  }
}

export const PostRepository = {
  async findMany(params: {
    page: number;
    limit: number;
    q?: string;
    status?: string;
    categoryId?: bigint;
    authorId?: bigint;
    onlyPublished?: boolean;
  }) {
    const { page, limit, q, status, categoryId, authorId, onlyPublished } = params;
    const where: any = {
      ...(q && { title: { contains: q } }),
      ...(status && status !== "all" && { status }),
      ...(categoryId && { categoryId }),
      ...(authorId && { authorId }),
      ...(onlyPublished && { status: "published" }),
    };
    const [items, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: postInclude,
      }),
      prisma.post.count({ where }),
    ]);
    return { items, total };
  },

  async findById(id: bigint) {
    return prisma.post.findUnique({ where: { id }, include: postInclude });
  },

  async findBySlug(slug: string) {
    return prisma.post.findUnique({ where: { slug }, include: postInclude });
  },

  async incrementView(id: bigint): Promise<void> {
    await prisma.post.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  },

  async create(input: {
    title: string;
    slug?: string;
    summary?: string;
    content?: string;
    thumbnail?: string;
    categoryId?: string;
    authorId: string;
    status?: string;
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string;
    publishedAt?: string;
    tagIds?: string[];
  }): Promise<Post> {
    const slug = await ensureUniqueSlug(input.slug || slugify(input.title));
    const status = (input.status as any) || "draft";
    const isPublished = status === "published";
    const data: any = {
      title: input.title,
      slug,
      summary: input.summary || null,
      content: input.content || null,
      thumbnail: input.thumbnail || null,
      categoryId: input.categoryId ? BigInt(input.categoryId) : null,
      authorId: BigInt(input.authorId),
      status,
      seoTitle: input.seoTitle || null,
      seoDescription: input.seoDescription || null,
      seoKeywords: input.seoKeywords || null,
      publishedAt: isPublished
        ? input.publishedAt
          ? new Date(input.publishedAt)
          : new Date()
        : input.publishedAt
        ? new Date(input.publishedAt)
        : null,
    };
    if (input.tagIds && input.tagIds.length) {
      data.tags = {
        create: input.tagIds.map((tid) => ({ tagId: BigInt(tid) })),
      };
    }
    return prisma.post.create({ data });
  },

  async update(
    id: bigint,
    input: Partial<{
      title: string;
      slug?: string;
      summary?: string;
      content?: string;
      thumbnail?: string;
      categoryId?: string;
      status?: string;
      seoTitle?: string;
      seoDescription?: string;
      seoKeywords?: string;
      publishedAt?: string;
      tagIds?: string[];
    }>
  ): Promise<Post> {
    const data: any = {};
    if (input.title !== undefined) {
      data.title = input.title;
      if (!input.slug) data.slug = await ensureUniqueSlug(slugify(input.title), id);
    }
    if (input.slug !== undefined) data.slug = await ensureUniqueSlug(input.slug, id);
    if (input.summary !== undefined) data.summary = input.summary || null;
    if (input.content !== undefined) data.content = input.content || null;
    if (input.thumbnail !== undefined) data.thumbnail = input.thumbnail || null;
    if (input.categoryId !== undefined)
      data.categoryId = input.categoryId ? BigInt(input.categoryId) : null;
    if (input.seoTitle !== undefined) data.seoTitle = input.seoTitle || null;
    if (input.seoDescription !== undefined) data.seoDescription = input.seoDescription || null;
    if (input.seoKeywords !== undefined) data.seoKeywords = input.seoKeywords || null;

    if (input.status !== undefined) {
      data.status = input.status;
      if (input.status === "published") {
        data.publishedAt = input.publishedAt ? new Date(input.publishedAt) : new Date();
      }
    } else if (input.publishedAt !== undefined) {
      data.publishedAt = input.publishedAt ? new Date(input.publishedAt) : null;
    }

    if (input.tagIds !== undefined) {
      await prisma.postTag.deleteMany({ where: { postId: id } });
      if (input.tagIds.length) {
        data.tags = {
          create: input.tagIds.map((tid) => ({ tagId: BigInt(tid) })),
        };
      }
    }

    return prisma.post.update({ where: { id }, data });
  },

  async delete(id: bigint): Promise<void> {
    await prisma.post.delete({ where: { id } });
  },

  async count(onlyPublished = false): Promise<number> {
    return prisma.post.count(
      onlyPublished ? { where: { status: "published" } } : undefined
    );
  },

  async recent(limit = 5) {
    return prisma.post.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      take: limit,
      include: postInclude,
    });
  },
};