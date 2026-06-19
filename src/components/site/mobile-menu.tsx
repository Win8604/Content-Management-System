"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type Category = { id: string; name: string; slug: string };

export default function MobileMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md hover:bg-accent"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute top-16 left-0 right-0 border-b bg-background shadow-lg z-50">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            <Link
              href="/"
              className="px-3 py-2 rounded-md hover:bg-accent font-medium"
              onClick={() => setOpen(false)}
            >
              Trang chủ
            </Link>
            <Link
              href="/blog"
              className="px-3 py-2 rounded-md hover:bg-accent font-medium"
              onClick={() => setOpen(false)}
            >
              Blog
            </Link>
            {categories.slice(0, 6).map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.slug}`}
                className="px-3 py-2 rounded-md hover:bg-accent text-muted-foreground"
                onClick={() => setOpen(false)}
              >
                {c.name}
              </Link>
            ))}
            <Link
              href="/about"
              className="px-3 py-2 rounded-md hover:bg-accent text-muted-foreground"
              onClick={() => setOpen(false)}
            >
              Giới thiệu
            </Link>
            <Link
              href="/contact"
              className="px-3 py-2 rounded-md hover:bg-accent text-muted-foreground"
              onClick={() => setOpen(false)}
            >
              Liên hệ
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}