import path from "path";
import { promises as fs } from "fs";
import { MediaRepository, detectMediaType } from "@/repositories/media.repository";
import { serialize } from "@/lib/utils";
import type { Paginated, PublicMedia } from "@/types";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const PUBLIC_PREFIX = "/uploads";
const MAX_FILE_SIZE = Number(process.env.MAX_FILE_SIZE || 10 * 1024 * 1024); // 10MB default
const ALLOWED_TYPES = (process.env.ALLOWED_FILE_TYPES || "jpg,jpeg,png,webp,gif,svg,pdf,mp4,webm")
  .split(",")
  .map((t) => t.trim().toLowerCase());

function toPublic(m: any): PublicMedia {
  return {
    id: m.id.toString(),
    fileName: m.fileName,
    fileUrl: m.fileUrl,
    fileType: m.fileType as PublicMedia["fileType"],
    mimeType: m.mimeType ?? null,
    fileSize: m.fileSize ? Number(m.fileSize) : null,
    userId: m.userId ? m.userId.toString() : null,
    uploaderName: m.user?.name ?? null,
    createdAt: m.createdAt ? m.createdAt.toISOString() : new Date().toISOString(),
  };
}

function sanitizeFileName(name: string): string {
  // Strip accents and keep only safe characters.
  const base = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d");
  const ext = path.extname(base).toLowerCase();
  const stem = path.basename(base, ext).replace(/[^a-zA-Z0-9-_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return `${stem || "file"}${ext}`;
}

async function ensureUploadDir() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export const MediaService = {
  async list(params: {
    page?: number;
    limit?: number;
    q?: string;
    fileType?: string;
  }): Promise<Paginated<PublicMedia>> {
    const page = params.page || 1;
    const limit = params.limit || 24;
    const { items, total } = await MediaRepository.findMany({
      page,
      limit,
      q: params.q,
      fileType: params.fileType,
    });
    return {
      items: items.map(toPublic),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  async getById(id: string) {
    const m = await MediaRepository.findById(BigInt(id));
    return m ? toPublic(m) : null;
  },

  /**
   * Save an uploaded file to disk and create a Media record.
   * `file` is a File/Blob-like object with .name and .type.
   */
  async upload(input: {
    file: { name: string; type: string; size: number; arrayBuffer: () => Promise<ArrayBuffer> };
    userId?: string;
  }): Promise<PublicMedia> {
    const { file, userId } = input;
    const ext = path.extname(file.name).slice(1).toLowerCase();

    // Validation
    if (!ext || !ALLOWED_TYPES.includes(ext)) {
      throw new Error(`Loại file không được phép. Cho phép: ${ALLOWED_TYPES.join(", ")}`);
    }
    if (file.size <= 0) {
      throw new Error("File rỗng");
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new Error(`File quá lớn. Tối đa ${Math.round(MAX_FILE_SIZE / 1024 / 1024)}MB`);
    }

    await ensureUploadDir();

    // Unique filename: <timestamp>-<random>-<safe-name>
    const safe = sanitizeFileName(file.name);
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safe}`;
    const filePath = path.join(UPLOAD_DIR, unique);
    const fileUrl = `${PUBLIC_PREFIX}/${unique}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    const fileType = detectMediaType(file.type || ext);
    const created = await MediaRepository.create({
      userId: userId ? BigInt(userId) : null,
      fileName: file.name,
      fileUrl,
      fileType,
      mimeType: file.type || null,
      fileSize: file.size,
    });

    return toPublic({ ...created, user: null });
  },

  async remove(id: string): Promise<void> {
    const existing = await MediaRepository.findById(BigInt(id));
    if (!existing) throw new Error("Không tìm thấy media");

    // Delete the file from disk (ignore errors if missing).
    if (existing.fileUrl?.startsWith(PUBLIC_PREFIX)) {
      const rel = existing.fileUrl.slice(PUBLIC_PREFIX.length + 1);
      const abs = path.join(UPLOAD_DIR, rel);
      try {
        await fs.unlink(abs);
      } catch {
        /* file may already be gone */
      }
    }
    await MediaRepository.delete(BigInt(id));
  },

  /** Serialize helper for API routes (BigInt-safe). */
  serialize,
};