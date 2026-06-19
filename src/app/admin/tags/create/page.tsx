import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TagForm from "../../_components/tag-form";

export const metadata = { title: "Tạo thẻ" };

export default function CreateTagPage() {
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
        <h1 className="text-2xl font-bold">Tạo thẻ mới</h1>
      </div>
      <div className="card p-6">
        <TagForm mode="create" />
      </div>
    </div>
  );
}