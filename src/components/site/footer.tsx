import Link from "next/link";
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { CategoryService } from "@/services/category.service";
import { SettingService } from "@/services/setting.service";

export default async function Footer() {
  const [categories, s] = await Promise.all([
    CategoryService.listPublic(),
    SettingService.getMany([
      "site_name",
      "site_short_name",
      "site_logo",
      "site_description",
      "advanced_footer_copyright",
      "social_facebook",
      "social_twitter",
      "social_youtube",
      "social_instagram",
      "social_linkedin",
      "social_github",
      "contact_email",
      "contact_phone",
      "contact_address",
    ]),
  ]);
  const year = new Date().getFullYear();
  const siteName = s.site_name || "CMS Blog";
  const shortName = s.site_short_name || "C";
  const logo = s.site_logo;
  const description =
    s.site_description ||
    "Hệ thống quản lý nội dung hiện đại - Headless CMS xây dựng bằng Next.js, React, MySQL và Prisma.";
  const copyright =
    s.advanced_footer_copyright ||
    `© ${year} ${siteName}. All rights reserved.`;

  const socials = [
    { url: s.social_facebook, Icon: Facebook, label: "Facebook" },
    { url: s.social_twitter, Icon: Twitter, label: "Twitter" },
    { url: s.social_youtube, Icon: Youtube, label: "YouTube" },
    { url: s.social_instagram, Icon: Instagram, label: "Instagram" },
    { url: s.social_linkedin, Icon: Linkedin, label: "LinkedIn" },
    { url: s.social_github, Icon: Github, label: "GitHub" },
  ].filter((x) => x.url);

  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt={siteName} className="h-8 w-8 rounded-md object-cover" />
            ) : (
              <div className="h-8 w-8 rounded-md bg-primary text-primary-foreground grid place-items-center font-bold">
                {shortName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="font-bold">{siteName}</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
          {socials.length > 0 && (
            <div className="flex items-center gap-2 mt-4">
              {socials.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-8 w-8 rounded-full bg-muted grid place-items-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-semibold mb-3">Liên kết</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="text-muted-foreground hover:text-primary">
                Trang chủ
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-muted-foreground hover:text-primary">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-muted-foreground hover:text-primary">
                Giới thiệu
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted-foreground hover:text-primary">
                Liên hệ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Danh mục</h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link
                  href={`/category/${c.slug}`}
                  className="text-muted-foreground hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {(s.contact_email || s.contact_phone || s.contact_address) && (
        <div className="border-t">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {s.contact_email && (
              <a href={`mailto:${s.contact_email}`} className="flex items-center gap-1.5 hover:text-primary">
                <Mail className="h-4 w-4" /> {s.contact_email}
              </a>
            )}
            {s.contact_phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="h-4 w-4" /> {s.contact_phone}
              </span>
            )}
            {s.contact_address && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {s.contact_address}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="border-t py-4 text-center text-sm text-muted-foreground">
        {copyright}
      </div>
    </footer>
  );
}
