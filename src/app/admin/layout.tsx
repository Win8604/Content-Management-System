import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Tags,
  Settings,
  Users,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  KeyRound,
} from "lucide-react";
import { getSession, clearSessionCookie } from "@/lib/auth";

// Admin pages use session (cookies) → render dynamically.
export const dynamic = "force-dynamic";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/posts", label: "Bài viết", icon: FileText },
  { href: "/admin/categories", label: "Danh mục", icon: FolderTree },
  { href: "/admin/tags", label: "Thẻ", icon: Tags },
  { href: "/admin/users", label: "Người dùng", icon: Users },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/settings", label: "Cài đặt", icon: Settings },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // Login page renders full-screen (no sidebar); middleware protects other routes.
  if (!session) return <>{children}</>;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col bg-card border-r min-h-screen sticky top-0">
          <div className="px-6 py-5 border-b">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-primary text-primary-foreground grid place-items-center font-bold">
                C
              </div>
              <span className="font-semibold">CMS Admin</span>
            </Link>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="px-3 py-4 border-t space-y-1">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent"
            >
              <ExternalLink className="h-4 w-4" />
              Xem trang
            </Link>
            <Link
              href="/admin/change-password"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent"
            >
              <KeyRound className="h-4 w-4" />
              Đổi mật khẩu
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
                Đăng xuất
              </button>
            </form>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Topbar */}
          <header className="sticky top-0 z-10 bg-card/80 backdrop-blur border-b h-14 flex items-center justify-between px-6">
            <div className="md:hidden font-semibold">CMS Admin</div>
            <div className="hidden md:block text-sm text-muted-foreground">
              Xin chào, <span className="font-medium text-foreground">{session.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {session.roles.map((r) => (
                  <span key={r} className="badge border-primary/30 text-primary">
                    {r}
                  </span>
                ))}
              </div>
              <div className="h-8 w-8 rounded-full bg-primary/10 grid place-items-center text-sm font-semibold text-primary">
                {session.name.charAt(0).toUpperCase()}
              </div>
            </div>
          </header>

          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

async function logoutAction() {
  "use server";
  await clearSessionCookie();
  redirect("/admin/login");
}
