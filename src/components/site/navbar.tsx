import Link from "next/link";
import { Newspaper } from "lucide-react";
import { CategoryService } from "@/services/category.service";
import { SettingService } from "@/services/setting.service";
import SearchBox from "./search-box";
import MobileMenu from "./mobile-menu";

export default async function Navbar() {
  const [categories, settings] = await Promise.all([
    CategoryService.listPublic(),
    SettingService.getMany(["site_name", "site_short_name", "site_logo"]),
  ]);
  const siteName = settings.site_name || "CMS Blog";
  const shortName = settings.site_short_name || "C";
  const logo = settings.site_logo;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt={siteName} className="h-8 w-8 rounded-md object-cover" />
          ) : (
            <div className="h-8 w-8 rounded-md bg-primary text-primary-foreground grid place-items-center font-bold">
              {shortName.charAt(0).toUpperCase()}
            </div>
          )}
          <span className="font-bold hidden sm:inline">{siteName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-primary font-medium">Trang chủ</Link>
          <Link href="/blog" className="hover:text-primary font-medium">Blog</Link>
          {categories.slice(0, 4).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="hover:text-primary text-muted-foreground"
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SearchBox />
          <Link href="/blog" className="md:hidden btn btn-outline btn-sm">
            <Newspaper className="h-4 w-4" />
          </Link>
          <MobileMenu categories={categories} />
        </div>
      </div>
    </header>
  );
}
