import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionFromRequest } from "@/lib/auth";

// Auth pages accessible without session.
const PUBLIC_AUTH_PAGES = new Set([
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
]);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /admin pages (except public auth pages).
  if (pathname.startsWith("/admin") && !PUBLIC_AUTH_PAGES.has(pathname)) {
    const session = await getSessionFromRequest(req);
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Protect dashboard API.
  if (pathname.startsWith("/api/dashboard")) {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/dashboard/:path*"],
};