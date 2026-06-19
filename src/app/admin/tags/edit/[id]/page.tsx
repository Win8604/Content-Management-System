import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import TagForm from "../../../_components/tag-form";
import { TagService } from "@/services/tag.service";

export const metadata = { title: "Sửa thẻ" };

export default async function EditTagPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tag = await TagService.getById(id);
  if (!tag) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link
          href="/admin/tags"
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại
        </Link>
        <h1 className="text-2xl font-bold">Sửa thẻ</h1>
        <p className="text-muted-foreground text-sm">{tag.name}</p>
      </div>
      <div className="card p-6">
        <TagForm mode="edit" initial={{ id: tag.id, name: tag.name, slug: tag.slug }} />
      </div>
    </div>
  );
}