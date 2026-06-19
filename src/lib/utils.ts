import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes intelligently. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Convert a string to a URL-friendly slug (Vietnamese-aware). */
export function slugify(input: string): string {
  return input
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Format a date for display. */
export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Convert BigInt/Date fields of a Prisma object to JSON-safe values. */
export function serialize<T>(obj: T): T {
  return JSON.parse(
    JSON.stringify(obj, (_k, v) =>
      typeof v === "bigint" ? v.toString() : v
    )
  ) as T;
}

/** Truncate a string to `n` characters. */
export function truncate(str: string, n: number): string {
  if (!str) return "";
  return str.length > n ? str.slice(0, n).trimEnd() + "…" : str;
}