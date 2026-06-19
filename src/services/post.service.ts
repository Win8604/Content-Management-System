import { PostRepository } from "@/repositories/post.repository";
import { serialize } from "@/lib/utils";
import type { Paginated, PublicPost } from "@/types";

function toPublic(p: any): PublicPost {
  return {
    id: p.id.toString(),
    title: p.title,
    slug: p.slug,
    summary: p.summary,
    content: p.content,
    thumbnail: p.thumbnail,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    status: p.status,
    viewCount: Number(p.viewCount),
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    category: p.category
      ? {
          id: p.category.id.toString(),
          name: p.category.name,
          slug: p.category.slug,
          description: p.category.description,
          status: p.category.status,
        }
      : null,
    author: p.author
      ? {
          id: p.author.id.toString(),
          name: p.author.name,
          avatar: p.author.avatar,
        }
      : null,
    tags: p.tags?.map((pt: any) => ({
      id: pt.tag.id.toString(),
      name: pt.tag.name,
      slug: pt.tag.slug,
    })),
  };
}

export const PostService = {
  async list(params: {
    page?: number;
    limit?: number;
    q?: string;
    status?: string;
    categoryId?: string;
    authorId?: string;
    onlyPublished?: boolean;
  }): Promise<Paginated<PublicPost>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const { items, total } = await PostRepository.findMany({
      page,
      limit,
      q: params.q,
      status: params.status,
      categoryId: params.categoryId ? BigInt(params.categoryId) : undefined,
      authorId: params.authorId ? BigInt(params.authorId) : undefined,
      onlyPublished: params.onlyPublished,
    });
    return {
      items: items.map(toPublic),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  async recent(limit = 5): Promise<PublicPost[]> {
    return (await PostRepository.recent(limit)).map(toPublic);
  },

  async getById(id: string) {
    const p = await PostRepository.findById(BigInt(id));
    return p ? toPublic(p) : null;
  },

  async getBySlug(slug: string, incrementView = false) {
    const p = await PostRepository.findBySlug(slug);
    if (!p) return null;
    if (incrementView) await PostRepository.incrementView(p.id);
    return toPublic(p);
  },

  async create(input: any) {
    return toPublic(await PostRepository.create(input));
  },

  async update(id: string, input: any) {
    return toPublic(await PostRepository.update(BigInt(id), input));
  },

  async remove(id: string) {
    await PostRepository.delete(BigInt(id));
  },

  async stats() {
    return serialize({
      total: await PostRepository.count(false),
      published: await PostRepository.count(true),
    });
  },
};