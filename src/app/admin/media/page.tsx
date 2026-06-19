import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";
import { MediaService } from "@/services/media.service";
import MediaUploader from "./_components/media-uploader";
import MediaCard from "./_components/media-card";

export const metadata = { title: "Thư viện Media" };

const TYPE_FILTERS = [
  { value: "all", label: "Tất cả" },
  { value: "image", label: "Hình ảnh" },
  { value: "video", label: "Video" },
  { value: "document", label: "Tài liệu" },
  { value: "other", label: "Khác" },
];

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; fileType?: string }>;
}) {
  const { page, q, fileType } = await searchParams;
  const data = await MediaService.list({
    page: page ? Number(page) : 1,
    limit: 24,
    q,
    fileType,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ImageIcon className="h-6 w-6" />
            Thư viện Media
          </h1>
          <p className="text-muted-foreground text-sm">
            Tải lên và quản lý file ({data.total} file)
          </p>
        </div>
      </div>

      <MediaUploader />

      <div className="flex flex-wrap items-center gap-2">
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={q || ""}
            placeholder="Tìm theo tên file..."
            className="input max-w-xs"
          />
          {fileType && fileType !== "all" && (
            <input type="hidden" name="fileType" value={fileType} />
          )}
          <button className="btn btn-outline">Tìm</button>
        </form>

        <div className="flex gap-1 ml-auto">
          {TYPE_FILTERS.map((f) => {
            const params = new URLSearchParams();
            if (q) params.set("q", q);
            if (f.value !== "all") params.set("fileType", f.value);
            const active = (fileType || "all") === f.value;
            return (
              <Link
                key={f.value}
                href={`/admin/media${params.size ? `?${params.toString()}` : ""}`}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border hover:bg-accent"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </div>
      </div>

      {data.items.length === 0 ? (
        <div className="card text-center text-muted-foreground py-16">
          <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-40" />
          <p>Chưa có file nào. Tải lên file đầu tiên của bạn.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {data.items.map((m) => (
            <MediaCard
              key={m.id}
              id={m.id}
              fileName={m.fileName}
              fileUrl={m.fileUrl}
              fileType={m.fileType}
              mimeType={m.mimeType}
              fileSize={m.fileSize}
              uploaderName={m.uploaderName}
              createdAt={m.createdAt}
            />
          ))}
        </div>
      )}

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: data.totalPages }).map((_, i) => {
            const params = new URLSearchParams();
            params.set("page", String(i + 1));
            if (q) params.set("q", q);
            if (fileType && fileType !== "all") params.set("fileType", fileType);
            return (
              <Link
                key={i}
                href={`/admin/media?${params.toString()}`}
                className={`px-3 py-1.5 rounded-md text-sm ${
                  data.page === i + 1
                    ? "bg-primary text-primary-foreground"
                    : "border hover:bg-accent"
                }`}
              >
                {i + 1}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}