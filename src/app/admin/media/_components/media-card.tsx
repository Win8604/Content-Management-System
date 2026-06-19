"use client";

import { useState } from "react";
import { Copy, Trash2, Loader2, Check, FileText, Film, File } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface MediaCardProps {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  mimeType?: string | null;
  fileSize?: number | null;
  uploaderName?: string | null;
  createdAt: string;
}

function formatSize(bytes?: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function MediaCard(props: MediaCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const absoluteUrl = props.fileUrl.startsWith("http")
    ? props.fileUrl
    : props.fileUrl;

  async function handleDelete() {
    if (!confirm(`Xóa file "${props.fileName}"?`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/media/${props.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Xóa thất bại");
      toast.success("Đã xóa");
      router.refresh();
    } catch (e: any) {
      toast.error(e.message || "Có lỗi xảy ra");
    } finally {
      setDeleting(false);
    }
  }

  async function handleCopy() {
    try {
      const url = `${window.location.origin}${props.fileUrl}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Đã sao chép URL");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Không thể sao chép");
    }
  }

  return (
    <div className="card overflow-hidden group relative">
      <div className="aspect-square bg-muted/40 grid place-items-center overflow-hidden">
        {props.fileType === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={absoluteUrl}
            alt={props.fileName}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : props.fileType === "video" ? (
          <div className="text-center text-muted-foreground">
            <Film className="h-10 w-10 mx-auto mb-1" />
            <span className="text-xs">Video</span>
          </div>
        ) : props.fileType === "document" ? (
          <div className="text-center text-muted-foreground">
            <FileText className="h-10 w-10 mx-auto mb-1" />
            <span className="text-xs">{props.mimeType || "Document"}</span>
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            <File className="h-10 w-10 mx-auto mb-1" />
            <span className="text-xs">File</span>
          </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        <p className="text-sm font-medium truncate" title={props.fileName}>
          {props.fileName}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatSize(props.fileSize)}</span>
          <span className="badge border-muted-foreground/20 capitalize">
            {props.fileType}
          </span>
        </div>
        {props.uploaderName && (
          <p className="text-xs text-muted-foreground truncate">
            bởi {props.uploaderName}
          </p>
        )}

        <div className="flex items-center gap-1 pt-1">
          <a
            href={absoluteUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm flex-1 justify-center"
          >
            Xem
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-outline btn-sm"
            title="Sao chép URL"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="btn btn-outline btn-sm text-destructive hover:bg-destructive/10"
            title="Xóa"
          >
            {deleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}