import { NextRequest } from "next/server";
import { MediaService } from "@/services/media.service";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  forbidden,
  notFound,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();

    const { id } = await params;
    const data = await MediaService.getById(id);
    if (!data) return notFound("Không tìm thấy media");
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy media", e);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r: string) => ["Admin", "Editor"].includes(r)))
      return forbidden("Bạn không có quyền xóa media");

    const { id } = await params;
    const existing = await MediaService.getById(id);
    if (!existing) return notFound("Không tìm thấy media");

    await MediaService.remove(id);
    return ok(null, "Xóa media thành công");
  } catch (e: any) {
    if (e?.message) return badRequest(e.message);
    return serverError("Lỗi xóa media", e);
  }
}