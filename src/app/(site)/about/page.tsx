import { Info } from "lucide-react";

export const metadata = {
  title: "Giới thiệu",
  description: "Tìm hiểu về CMS Blog",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-6">
        <Info className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Giới thiệu</h1>
      </div>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>
          <strong>CMS Blog</strong> là hệ thống quản lý nội dung hiện đại được
          xây dựng theo mô hình Headless CMS, tách biệt rõ ràng giữa phần quản
          trị dữ liệu và phần hiển thị nội dung.
        </p>
        <h2>Công nghệ sử dụng</h2>
        <ul>
          <li><strong>Frontend:</strong> React 19, Next.js 15, TypeScript, Tailwind CSS</li>
          <li><strong>Backend:</strong> Next.js API Routes, Server Actions</li>
          <li><strong>Database:</strong> MySQL 8 với Prisma ORM</li>
          <li><strong>Auth:</strong> JWT (jose), bcrypt</li>
          <li><strong>Validation:</strong> Zod, React Hook Form</li>
        </ul>
        <h2>Tính năng nổi bật</h2>
        <ul>
          <li>Quản trị nội dung đầy đủ CRUD (Bài viết, Danh mục, Thẻ)</li>
          <li>Phân quyền RBAC (Admin, Editor, Author)</li>
          <li>Tối ưu SEO với metadata, OpenGraph, Twitter Card</li>
          <li>Giao diện responsive, thân thiện người dùng</li>
          <li>Dashboard thống kê trực quan</li>
        </ul>
        <h2>Mục tiêu</h2>
        <p>
          Mục tiêu của dự án là xây dựng một nền tảng CMS linh hoạt, hiệu năng
          cao, dễ mở rộng và sẵn sàng production - tương tự WordPress, Strapi,
          hay Contentful nhưng được kiểm soát hoàn toàn bởi bạn.
        </p>
      </div>
    </div>
  );
}