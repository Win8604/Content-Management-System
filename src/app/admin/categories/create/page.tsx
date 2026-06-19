import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CategoryForm from "../../_components/category-form";

export const metadata = { title: "Tạo danh mục" };

export default function CreateCategoryPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link
          href="/admin/categories"
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại
        </Link>
        <h1 className="text-2xl font-bold">Tạo danh mục mới</h1>
      </div>
      <div className="card p-6">
        <CategoryForm mode="create" />
      </div>
    </div>
  );
}