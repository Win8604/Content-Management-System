// E2E test calling services directly (no HTTP server needed).
// Verifies the admin content flow that the README requires.
// Usage: npx tsx scripts/test-e2e-direct.ts
import { PostService } from "../src/services/post.service";
import { CategoryService } from "../src/services/category.service";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error("❌ FAIL: " + msg);
  console.log("✅ " + msg);
}

async function main() {
  console.log("=== Direct E2E: Admin content flow (service layer) ===\n");

  // 1) Public list BEFORE (only published posts visible)
  console.log("1) Public posts list (before)...");
  const before = await PostService.list({ page: 1, limit: 100, onlyPublished: true });
  const beforeCount = (before as any).total ?? (before as any).items?.length ?? 0;
  console.log("   Visible to public:", beforeCount);

  // 2) Admin creates a post
  console.log("\n2) Admin creates a new post...");
  const slug = `e2e-direct-${Date.now()}`;
  const created = await PostService.create({
    title: "Bài test E2E",
    slug,
    summary: "Tóm tắt test",
    content: "<p>Nội dung test</p>",
    status: "published",
    categoryId: 1,
    authorId: 1,
    publishedAt: new Date(),
  });
  const postId = (created as any).id;
  console.log("   Created id:", postId, "slug:", slug);
  assert(!!postId, "Post created with id");

  // 3) Public list AFTER must increase
  console.log("\n3) Public posts list (after)...");
  const after = await PostService.list({ page: 1, limit: 100, onlyPublished: true });
  const afterCount = (after as any).total ?? (after as any).items?.length ?? 0;
  console.log("   Visible to public:", afterCount);
  assert(afterCount === (beforeCount || 0) + 1, "Public count increased by 1");

  // 4) Fetch by slug (public)
  console.log("\n4) Fetch by slug...");
  const bySlug = await PostService.getBySlug(slug);
  console.log("   Title:", (bySlug as any)?.title);
  assert((bySlug as any)?.slug === slug, "Public can fetch post by slug");

  // 5) Admin updates
  console.log("\n5) Admin updates post...");
  const updated = await PostService.update(postId, {
    title: "Bài test E2E (đã sửa)",
  });
  console.log("   New title:", (updated as any)?.title);
  assert((updated as any)?.title === "Bài test E2E (đã sửa)", "Update works");

  // 6) Admin deletes
  console.log("\n6) Admin deletes post...");
  await PostService.remove(postId);
  const check = await PostService.getBySlug(slug).catch(() => null);
  assert(!check, "Deleted post no longer accessible");
  console.log("   ✅ Post deleted, no longer visible");

  // 7) Cleanup verification
  const final = await PostService.list({ page: 1, limit: 100, onlyPublished: true });
  const finalCount = (final as any).total ?? (final as any).items?.length ?? 0;
  assert(finalCount === (beforeCount || 0), "Public count back to original");

  console.log("\n=== ✅ E2E PASSED: Admin can create/edit/delete, public sees changes ===");
}

main()
  .catch((e) => {
    console.error("\n❌ E2E FAILED:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));