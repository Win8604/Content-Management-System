import { NextRequest } from "next/server";
import { MediaService } from "@/services/media.service";
import { mediaListSchema } from "@/validations";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  created,
  forbidden,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();

    const url = new URL(req.url);
    const parsed = mediaListSchema.safeParse(
      Object.fromEntries(url.searchParams)
    );
    if (!parsed.success) return badRequest("Tham số không hợp lệ");

    const data = await MediaService.list(parsed.data);
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy danh sách media", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor", "Author"].includes(r)))
      return forbidden("Bạn không có quyền tải lên media");

    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return badRequest("Vui lòng chọn file để tải lên");
    }

    const data = await MediaService.upload({
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
        arrayBuffer: () => file.arrayBuffer(),
      },
      userId: session.userId,
    });
    return created(data, "Tải lên thành công");
  } catch (e: any) {
    if (e?.message) return badRequest(e.message);
    return serverError("Lỗi tải lên media", e);
  }
}