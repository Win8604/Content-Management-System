"use client";

import { Share2, Facebook, Twitter, Linkedin, Link2 } from "lucide-react";
import { useState } from "react";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  const url = typeof window !== "undefined" ? window.location.href : "";
  const enc = encodeURIComponent;

  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
        <Share2 className="h-3.5 w-3.5" />
        Chia sẻ:
      </span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="h-8 w-8 rounded-md grid place-items-center text-muted-foreground hover:bg-blue-50 hover:text-blue-600 transition-colors"
        aria-label="Facebook"
      >
        <Facebook className="h-4 w-4" />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="h-8 w-8 rounded-md grid place-items-center text-muted-foreground hover:bg-sky-50 hover:text-sky-600 transition-colors"
        aria-label="Twitter"
      >
        <Twitter className="h-4 w-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="h-8 w-8 rounded-md grid place-items-center text-muted-foreground hover:bg-blue-50 hover:text-blue-700 transition-colors"
        aria-label="LinkedIn"
      >
        <Linkedin className="h-4 w-4" />
      </a>
      <button
        onClick={copyLink}
        className="h-8 w-8 rounded-md grid place-items-center text-muted-foreground hover:bg-accent transition-colors"
        aria-label="Copy link"
        title={copied ? "Đã chép!" : "Sao chép link"}
      >
        <Link2 className="h-4 w-4" />
      </button>
    </div>
  );
}