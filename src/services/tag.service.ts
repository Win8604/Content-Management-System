import { TagRepository } from "@/repositories/tag.repository";
import { serialize } from "@/lib/utils";
import type { Paginated, PublicTag } from "@/types";

function toPublic(t: any): PublicTag {
  return { id: t.id.toString(), name: t.name, slug: t.slug };
}

export const TagService = {
  async list(params: { page?: number; limit?: number; q?: string }) {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const { items, total } = await TagRepository.findMany({
      page,
      limit,
      q: params.q,
    });
    const result: Paginated<PublicTag> = {
      items: items.map(toPublic),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
    return result;
  },

  async listPublic() {
    return (await TagRepository.findPublic()).map(toPublic);
  },

  async getById(id: string) {
    const t = await TagRepository.findById(BigInt(id));
    return t ? toPublic(t) : null;
  },

  async getBySlug(slug: string) {
    const t = await TagRepository.findBySlug(slug);
    return t ? toPublic(t) : null;
  },

  async create(input: any) {
    return serialize(await TagRepository.create(input));
  },

  async update(id: string, input: any) {
    return serialize(await TagRepository.update(BigInt(id), input));
  },

  async remove(id: string) {
    await TagRepository.delete(BigInt(id));
  },
};