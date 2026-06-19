import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ---- Roles ----
  const adminRole = await prisma.role.upsert({
    where: { name: "Admin" },
    update: {},
    create: { name: "Admin", description: "Full access" },
  });
  const editorRole = await prisma.role.upsert({
    where: { name: "Editor" },
    update: {},
    create: { name: "Editor", description: "Manage content" },
  });
  const authorRole = await prisma.role.upsert({
    where: { name: "Author" },
    update: {},
    create: { name: "Author", description: "Create own content" },
  });

  // ---- Users ----
  const passwordHash = await bcrypt.hash("password123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cms.local" },
    update: { password: passwordHash, status: "active" },
    create: {
      name: "Administrator",
      email: "admin@cms.local",
      password: passwordHash,
      status: "active",
      roles: { create: [{ roleId: adminRole.id }] },
    },
  });
  const author = await prisma.user.upsert({
    where: { email: "author@cms.local" },
    update: { password: passwordHash, status: "active" },
    create: {
      name: "Author User",
      email: "author@cms.local",
      password: passwordHash,
      status: "active",
      roles: { create: [{ roleId: authorRole.id }] },
    },
  });

  // ---- Categories ----
  const categories = await Promise.all(
    [
      { name: "Công nghệ", slug: "cong-nghe" },
      { name: "Kinh doanh", slug: "kinh-doanh" },
      { name: "Đời sống", slug: "doi-song" },
    ].map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: {},
        create: { ...c, status: "active" },
      })
    )
  );

  // ---- Tags ----
  const tags = await Promise.all(
    ["Next.js", "React", "MySQL", "Prisma", "TypeScript"].map((t) =>
      prisma.tag.upsert({
        where: { slug: t.toLowerCase().replace(/\./g, "") },
        update: {},
        create: { name: t, slug: t.toLowerCase().replace(/\./g, "") },
      })
    )
  );

  // ---- Posts ----
  const postTitles = [
    "Bắt đầu với Next.js 15 và App Router",
    "Hướng dẫn tối ưu hiệu năng React",
    "Thiết kế cơ sở dữ liệu với Prisma",
    "Xây dựng Headless CMS hiện đại",
    "Bảo mật ứng dụng web với NextAuth",
  ];

  for (let i = 0; i < postTitles.length; i++) {
    const title = postTitles[i];
    const slug = `post-${i + 1}`;
    const exists = await prisma.post.findUnique({ where: { slug } });
    if (exists) continue;

    await prisma.post.create({
      data: {
        title,
        slug,
        summary: `Tóm tắt ngắn gọn cho bài viết "${title}".`,
        content: `<p>Đây là nội dung mẫu cho bài viết <strong>${title}</strong>.</p>`,
        thumbnail: `https://picsum.photos/seed/${i}/1200/630`,
        categoryId: categories[i % categories.length].id,
        authorId: admin.id,
        status: i < 3 ? "published" : "draft",
        publishedAt: i < 3 ? new Date() : null,
        viewCount: Math.floor(Math.random() * 500),
        seoTitle: title,
        seoDescription: `Mô tả SEO cho ${title}`,
        tags: {
          create: [
            { tagId: tags[i % tags.length].id },
            { tagId: tags[(i + 1) % tags.length].id },
          ],
        },
      },
    });
  }

  // ---- Menu ----
  await prisma.menu.upsert({
    where: { id: 1 },
    update: {},
    create: { title: "Trang chủ", url: "/", sortOrder: 0, status: "active" },
  });
  await prisma.menu.upsert({
    where: { id: 2 },
    update: {},
    create: { title: "Blog", url: "/blog", sortOrder: 1, status: "active" },
  });

  // ---- Banner ----
  await prisma.banner.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: "Welcome to CMS",
      imageUrl: "https://picsum.photos/seed/banner/1920/600",
      linkUrl: "/blog",
      sortOrder: 0,
      status: "active",
    },
  });

  // ---- Settings ----
  const settings = {
    site_name: "CMS Quản Lý Nội Dung",
    site_description: "Headless CMS built with Next.js + MySQL + Prisma",
    seo_title: "CMS - Quản lý nội dung hiện đại",
    seo_description: "Nền tảng CMS hiệu năng cao, bảo mật và SEO-friendly.",
    posts_per_page: "9",
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({
      where: { settingKey: key },
      update: {},
      create: { settingKey: key, settingValue: value },
    });
  }

  console.log("✅ Seed completed.");
  console.log("   Admin login: admin@cms.local / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });