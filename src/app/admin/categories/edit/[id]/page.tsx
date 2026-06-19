import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CategoryForm from "../../../_components/category-form";
import { CategoryService } from "@/services/category.service";

export const metadata = { title: "Sửa danh mục" };

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await CategoryService.getById(id);
  if (!category) notFound();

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
        <h1 className="text-2xl font-bold">Sửa danh mục</h1>
        <p className="text-muted-foreground text-sm">{category.name}</p>
      </div>
      <div className="card p-6">
        <CategoryForm
          mode="edit"
          initial={{
            id: category.id,
            name: category.name,
            slug: category.slug,
            description: category.description || undefined,
            status: category.status,
          }}
        />
      </div>
    </div>
  );
}