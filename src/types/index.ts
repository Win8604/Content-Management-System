export type ID = string; // BigInt serialized to string

export type RoleName = "Admin" | "Editor" | "Author";

export interface PaginationParams {
  page?: number;
  limit?: number;
  q?: string;
  status?: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PublicRole {
  id: ID;
  name: string;
  description?: string | null;
}

export interface PublicUser {
  id: ID;
  name: string;
  email: string;
  avatar?: string | null;
  status?: string;
  roles: string[];
  roleIds?: ID[];
  createdAt?: string;
}

export interface PublicCategory {
  id: ID;
  name: string;
  slug: string;
  description?: string | null;
  status: string;
  createdAt?: string;
}

export interface PublicTag {
  id: ID;
  name: string;
  slug: string;
}

export type SettingGroup =
  | "general"
  | "seo"
  | "social"
  | "contact"
  | "advanced";

export interface PublicSetting {
  key: string;
  value: string | null;
}

export interface PublicSettingGroup {
  [key: string]: string;
}

export type MediaType = "image" | "video" | "document" | "other";

export interface PublicMedia {
  id: ID;
  fileName: string;
  fileUrl: string;
  fileType: MediaType;
  mimeType?: string | null;
  fileSize?: number | null;
  userId?: ID | null;
  uploaderName?: string | null;
  createdAt: string;
}

export interface PublicPost {
  id: ID;
  title: string;
  slug: string;
  summary?: string | null;
  content?: string | null;
  thumbnail?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  status: string;
  viewCount: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  category?: PublicCategory | null;
  author?: { id: ID; name: string; avatar?: string | null } | null;
  tags?: PublicTag[];
}