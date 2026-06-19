import { CategoryRepository } from "@/repositories/category.repository";
import { serialize } from "@/lib/utils";
import type { Paginated, PublicCategory } from "@/types";

function toPublic(c: any): PublicCategory {
  return {
    id: c.id.toString(),
    name: c.name,
    slug: c.slug,
    description: c.description,
    status: c.status,
    createdAt: c.createdAt ? c.createdAt.toISOString() : undefined,
  };
}

export const CategoryService = {
  async list(params: {
    page?: number;
    limit?: number;
    q?: string;
    status?: string;
  }): Promise<Paginated<PublicCategory>> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const { items, total } = await CategoryRepository.findMany({
      page,
      limit,
      q: params.q,
      status: params.status,
    });
    return {
      items: items.map(toPublic),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  async listPublic() {
    return (await CategoryRepository.findPublic()).map(toPublic);
  },

  async getById(id: string) {
    const c = await CategoryRepository.findById(BigInt(id));
    return c ? toPublic(c) : null;
  },

  async getBySlug(slug: string) {
    const c = await CategoryRepository.findBySlug(slug);
    return c ? toPublic(c) : null;
  },

  async create(input: any) {
    return serialize(await CategoryRepository.create(input));
  },

  async update(id: string, input: any) {
    return serialize(await CategoryRepository.update(BigInt(id), input));
  },

  async remove(id: string) {
    await CategoryRepository.delete(BigInt(id));
  },
};