import { NextRequest } from "next/server";
import { SettingService } from "@/services/setting.service";
import { getSession } from "@/lib/auth";
import {
  badRequest,
  forbidden,
  ok,
  serverError,
  unauthorized,
} from "@/lib/api-response";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return unauthorized();

    const data = await SettingService.getAll();
    return ok(data);
  } catch (e) {
    return serverError("Lỗi lấy cài đặt", e);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return unauthorized();
    if (!session.roles.some((r: string) => ["Admin"].includes(r)))
      return forbidden("Bạn không có quyền cập nhật cài đặt");

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return badRequest("JSON không hợp lệ");
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return badRequest("Dữ liệu không hợp lệ");
    }

    // Normalize all values to strings.
    const items: Record<string, string> = {};
    for (const [key, value] of Object.entries(body)) {
      if (value === null || value === undefined) {
        items[key] = "";
      } else if (typeof value === "boolean") {
        items[key] = value ? "true" : "false";
      } else {
        items[key] = String(value);
      }
    }

    await SettingService.updateMany(items);
    const data = await SettingService.getAll();
    return ok(data, "Lưu cài đặt thành công");
  } catch (e) {
    return serverError("Lỗi lưu cài đặt", e);
  }
}