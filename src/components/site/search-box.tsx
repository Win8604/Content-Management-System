"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBox() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`/blog?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  }

  return (
    <form onSubmit={submit} className="relative">
      <div className="flex items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="Tìm kiếm..."
          className={`input transition-all ${
            open ? "w-48 md:w-64" : "w-9 md:w-9 px-2"
          } pr-8`}
        />
        <button
          type="submit"
          className="absolute right-2 text-muted-foreground hover:text-foreground"
          aria-label="Tìm"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}