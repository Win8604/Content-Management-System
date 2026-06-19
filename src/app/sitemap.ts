import type { MetadataRoute } from "next";
import { PostService } from "@/services/post.service";
import { CategoryService } from "@/services/category.service";
import type { PublicCategory, PublicPost } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// Render sitemap dynamically at request time (DB may not be reachable at build).
export const dynamic = "force-dynamic";

async function safeFetch() {
  try {
    const [postsData, categories] = await Promise.all([
      PostService.list({ page: 1, limit: 1000, onlyPublished: true }),
      CategoryService.listPublic(),
    ]);
    return { postsData, categories };
  } catch {
    return {
      postsData: { items: [] as PublicPost[] },
      categories: [] as PublicCategory[],
    };
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { postsData, categories } = await safeFetch();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE_URL}/category/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = postsData.items.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}