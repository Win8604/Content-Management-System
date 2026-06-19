"use client";

import { useState, useCallback, useRef } from "react";
import { UploadCloud, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function MediaUploader() {
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pending, setPending] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const addFiles = useCallback((files: FileList | null | File[]) => {
    if (!files) return;
    const arr = Array.from(files);
    if (arr.length === 0) return;
    setPending((prev) => [...prev, ...arr]);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  async function uploadAll() {
    if (pending.length === 0) return;
    setUploading(true);
    let okCount = 0;
    let failCount = 0;
    for (const file of pending) {
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/media", { method: "POST", body: fd });
        const data = await res.json().catch(() => null);
        if (!res.ok) throw new Error(data?.message || "Tải lên thất bại");
        okCount++;
      } catch (e: any) {
        failCount++;
        toast.error(`${file.name}: ${e.message || "Lỗi"}`);
      }
    }
    setUploading(false);
    setPending([]);
    if (okCount) toast.success(`Đã tải lên ${okCount} file`);
    if (okCount && !failCount) {
      router.refresh();
    } else if (okCount) {
      router.refresh();
    }
  }

  function removePending(idx: number) {
    setPending((prev) => prev.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          dragging
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/30"
        }`}
      >
        <UploadCloud className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
        <p className="text-sm font-medium">
          Kéo thả file vào đây hoặc bấm để chọn
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Hỗ trợ: jpg, png, webp, gif, svg, pdf, mp4... (tối đa 10MB/file)
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {pending.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">
            Đang chờ tải lên ({pending.length}):
          </p>
          <ul className="space-y-1">
            {pending.map((f, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
              >
                <span className="truncate">{f.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {(f.size / 1024).toFixed(0)} KB
                  </span>
                  <button
                    type="button"
                    onClick={() => removePending(i)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={uploadAll}
            disabled={uploading}
            className="btn btn-primary"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Đang tải lên...
              </>
            ) : (
              <>
                <UploadCloud className="h-4 w-4" />
                Tải lên ({pending.length})
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}