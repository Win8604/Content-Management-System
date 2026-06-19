import type { Metadata } from "next";
import "./globals.css";
import { SettingService } from "@/services/setting.service";

export async function generateMetadata(): Promise<Metadata> {
  const s = await SettingService.getMany([
    "seo_title",
    "seo_description",
    "seo_keywords",
    "seo_og_image",
  ]);
  const keywords = s.seo_keywords
    ? s.seo_keywords.split(",").map((k) => k.trim()).filter(Boolean)
    : ["CMS", "Next.js", "React", "MySQL", "Prisma", "Headless CMS"];
  return {
    title: {
      default: s.seo_title || "CMS Quản Lý Nội Dung",
      template: `%s | ${s.site_name || "CMS"}`,
    },
    description:
      s.seo_description ||
      "Hệ thống quản lý nội dung hiện đại - Headless CMS with Next.js + MySQL + Prisma",
    keywords,
    openGraph: s.seo_og_image
      ? { images: [{ url: s.seo_og_image }] }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen bg-background antialiased">{children}</body>
    </html>
  );
}