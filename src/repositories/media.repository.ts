import { prisma } from "@/lib/prisma";
import type { Media, MediaType } from "@prisma/client";

export const MediaRepository = {
  async findMany(params: {
    page: number;
    limit: number;
    q?: string;
    fileType?: string;
    userId?: bigint;
  }) {
    const { page, limit, q, fileType, userId } = params;
    const where: any = {
      ...(q ? { fileName: { contains: q } } : {}),
      ...(fileType && fileType !== "all" ? { fileType } : {}),
      ...(userId ? { userId } : {}),
    };
    const [items, total] = await Promise.all([
      prisma.media.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          user: { select: { name: true } },
        },
      }),
      prisma.media.count({ where }),
    ]);
    return { items, total };
  },

  async findById(id: bigint) {
    return prisma.media.findUnique({
      where: { id },
      include: { user: { select: { name: true } } },
    });
  },

  async create(input: {
    userId?: bigint | null;
    fileName: string;
    fileUrl: string;
    fileType: string;
    mimeType?: string | null;
    fileSize?: number | null;
  }): Promise<Media> {
    return prisma.media.create({
      data: {
        userId: input.userId ?? null,
        fileName: input.fileName,
        fileUrl: input.fileUrl,
        fileType: input.fileType,
        mimeType: input.mimeType ?? null,
        fileSize: input.fileSize ?? null,
      },
    });
  },

  async delete(id: bigint): Promise<void> {
    await prisma.media.delete({ where: { id } });
  },

  async count(): Promise<number> {
    return prisma.media.count();
  },
};

/** Map a MIME type to one of the MediaType enum values. */
export function detectMediaType(mimeType: string | null | undefined): MediaType {
  if (!mimeType) return "other";
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  const docTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument",
    "application/vnd.ms-excel",
    "application/vnd.ms-powerpoint",
    "text/plain",
    "text/csv",
    "application/zip",
    "application/x-rar-compressed",
  ];
  if (docTypes.some((t) => mimeType.startsWith(t))) return "document";
  return "other";
}