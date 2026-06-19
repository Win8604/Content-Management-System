import type { SettingGroup } from "@/types";

export type SettingInputType = "text" | "textarea" | "number" | "boolean" | "url" | "email" | "color" | "image";

export interface SettingDefinition {
  key: string;
  label: string;
  group: SettingGroup;
  type: SettingInputType;
  placeholder?: string;
  defaultValue?: string;
  helpText?: string;
}

export const SETTING_GROUPS: { value: SettingGroup; label: string; icon?: string }[] = [
  { value: "general", label: "Tổng quan", icon: "Settings" },
  { value: "seo", label: "SEO", icon: "Search" },
  { value: "social", label: "Mạng xã hội", icon: "Share2" },
  { value: "contact", label: "Liên hệ", icon: "Mail" },
  { value: "advanced", label: "Nâng cao", icon: "Wrench" },
];

export const SETTING_DEFINITIONS: SettingDefinition[] = [
  // ---- GENERAL ----
  {
    key: "site_name",
    label: "Tên website",
    group: "general",
    type: "text",
    defaultValue: "CMS Blog",
    helpText: "Tên hiển thị trên navbar và footer",
  },
  {
    key: "site_short_name",
    label: "Tên viết tắt (logo)",
    group: "general",
    type: "text",
    defaultValue: "CMS",
    helpText: "Ký tự đầu tiên hiển thị trong ô logo",
  },
  {
    key: "site_tagline",
    label: "Khẩu hiệu (Tagline)",
    group: "general",
    type: "text",
    defaultValue: "Hệ thống quản lý nội dung hiện đại",
  },
  {
    key: "site_description",
    label: "Mô tả website",
    group: "general",
    type: "textarea",
    defaultValue:
      "Hệ thống quản lý nội dung hiện đại - Headless CMS xây dựng bằng Next.js, React, MySQL và Prisma.",
    helpText: "Hiển thị ở footer",
  },
  {
    key: "site_logo",
    label: "Logo (URL)",
    group: "general",
    type: "image",
    helpText: "Để trống để dùng chữ cái đầu trong ô màu",
  },
  {
    key: "posts_per_page",
    label: "Số bài viết mỗi trang",
    group: "general",
    type: "number",
    defaultValue: "10",
  },

  // ---- SEO ----
  {
    key: "seo_title",
    label: "Tiêu đề SEO mặc định",
    group: "seo",
    type: "text",
    defaultValue: "CMS Quản Lý Nội Dung",
    helpText: "Title tag mặc định cho trang chủ",
  },
  {
    key: "seo_description",
    label: "Mô tả SEO mặc định",
    group: "seo",
    type: "textarea",
    defaultValue:
      "Hệ thống quản lý nội dung hiện đại - Headless CMS with Next.js + MySQL + Prisma",
  },
  {
    key: "seo_keywords",
    label: "Từ khóa SEO",
    group: "seo",
    type: "text",
    defaultValue: "CMS, Next.js, React, MySQL, Prisma, Headless CMS",
    helpText: "Phân tách bằng dấu phẩy",
  },
  {
    key: "seo_og_image",
    label: "Open Graph Image (URL)",
    group: "seo",
    type: "image",
    helpText: "Ảnh thumbnail khi chia sẻ mạng xã hội (1200x630)",
  },
  {
    key: "seo_google_analytics",
    label: "Google Analytics ID",
    group: "seo",
    type: "text",
    placeholder: "G-XXXXXXXXXX",
  },
  {
    key: "seo_google_search_console",
    label: "Google Search Console (verification)",
    group: "seo",
    type: "text",
    placeholder: "content meta tag value",
  },

  // ---- SOCIAL ----
  {
    key: "social_facebook",
    label: "Facebook URL",
    group: "social",
    type: "url",
    placeholder: "https://facebook.com/...",
  },
  {
    key: "social_twitter",
    label: "Twitter / X URL",
    group: "social",
    type: "url",
    placeholder: "https://twitter.com/...",
  },
  {
    key: "social_youtube",
    label: "YouTube URL",
    group: "social",
    type: "url",
    placeholder: "https://youtube.com/...",
  },
  {
    key: "social_instagram",
    label: "Instagram URL",
    group: "social",
    type: "url",
    placeholder: "https://instagram.com/...",
  },
  {
    key: "social_linkedin",
    label: "LinkedIn URL",
    group: "social",
    type: "url",
    placeholder: "https://linkedin.com/...",
  },
  {
    key: "social_github",
    label: "GitHub URL",
    group: "social",
    type: "url",
    placeholder: "https://github.com/...",
  },

  // ---- CONTACT ----
  {
    key: "contact_email",
    label: "Email liên hệ",
    group: "contact",
    type: "email",
    placeholder: "info@example.com",
  },
  {
    key: "contact_phone",
    label: "Số điện thoại",
    group: "contact",
    type: "text",
    placeholder: "+84...",
  },
  {
    key: "contact_address",
    label: "Địa chỉ",
    group: "contact",
    type: "textarea",
  },
  {
    key: "contact_map_url",
    label: "Google Maps Embed URL",
    group: "contact",
    type: "url",
    helpText: "URL iframe từ Google Maps",
  },

  // ---- ADVANCED ----
  {
    key: "advanced_maintenance_mode",
    label: "Chế độ bảo trì",
    group: "advanced",
    type: "boolean",
    defaultValue: "false",
    helpText: "Khi bật, trang công khai sẽ hiển thị thông báo bảo trì",
  },
  {
    key: "advanced_footer_copyright",
    label: "Dòng bản quyền footer",
    group: "advanced",
    type: "text",
    placeholder: "© 2026 Tên công ty. All rights reserved.",
  },
];

/** All keys with defaults applied. */
export const SETTING_DEFAULTS: Record<string, string> =
  SETTING_DEFINITIONS.reduce(
    (acc, def) => {
      acc[def.key] = def.defaultValue ?? "";
      return acc;
    },
    {} as Record<string, string>
  );

export function getSettingDefinitionsByGroup(group: SettingGroup): SettingDefinition[] {
  return SETTING_DEFINITIONS.filter((d) => d.group === group);
}