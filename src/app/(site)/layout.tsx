import { Wrench } from "lucide-react";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import { SettingService } from "@/services/setting.service";
import { getSession } from "@/lib/auth";

// All site pages require DB access (navbar categories etc.) → render dynamically.
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Maintenance mode: block public visitors, allow logged-in admins to preview.
  const [maintenance, session] = await Promise.all([
    SettingService.getBoolean("advanced_maintenance_mode"),
    getSession(),
  ]);

  if (maintenance && !session) {
    const siteName = await SettingService.get("site_name");
    const tagline = await SettingService.get("site_tagline");
    return (
      <div className="min-h-screen grid place-items-center bg-muted/30 p-6 text-center">
        <div className="max-w-md space-y-4">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary grid place-items-center mx-auto">
            <Wrench className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold">{siteName} đang bảo trì</h1>
          <p className="text-muted-foreground">
            {tagline || "Chúng tôi sẽ quay lại sớm. Xin cảm ơn đã ghé thăm!"}
          </p>
          <p className="text-xs text-muted-foreground">
            Nếu bạn là quản trị viên, hãy{" "}
            <a href="/admin/login" className="text-primary underline">
              đăng nhập
            </a>{" "}
            để xem trước trang.
          </p>
        </div>
      </div>
    );
  }

  // Admin previewing: show a maintenance banner.
  const banner = maintenance && session;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {banner && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 text-amber-700 dark:text-amber-400 text-sm text-center py-2 px-4">
          🚧 Trang đang ở chế độ bảo trì. Khách truy cập sẽ thấy trang bảo trì.
        </div>
      )}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
