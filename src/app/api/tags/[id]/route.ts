import { NextRequest } from "next/server";
import { TagService } from "@/services/tag.service";
import { tagSchema } from "@/validations";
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
    const { id } = await params;
    const data = await TagService.getById(id);
    if (!data) return notFound("Không tìm thấy thẻ");
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy thẻ", e);
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin", "Editor"].includes(r)))
      return forbidden("Bạn không có quyền cập nhật thẻ");

    const { id } = await params;
    const body = await req.json();
    const parsed = tagSchema.partial().safeParse(body);
    if (!parsed.success)
      return badRequest("Dữ liệu không hợp lệ", parsed.error.flatten().fieldErrors);

    const existing = await TagService.getById(id);
    if (!existing) return notFound("Không tìm thấy thẻ");

    const data = await TagService.update(id, parsed.data);
    return ok(data, "Cập nhật thẻ thành công");
  } catch (e) {
    return serverError("Lỗi cập nhật thẻ", e);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r) => ["Admin"].includes(r)))
      return forbidden("Bạn không có quyền xóa thẻ");

    const { id } = await params;
    const existing = await TagService.getById(id);
    if (!existing) return notFound("Không tìm thấy thẻ");

    await TagService.remove(id);
    return ok(null, "Xóa thẻ thành công");
  } catch (e) {
    return serverError("Lỗi xóa thẻ", e);
  }
}