import bcrypt from "bcryptjs";

const BCRYPT_ROUNDS = 10;

/** Hash a password using bcrypt (consistent with prisma/seed.ts). */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Verify a plain password against a stored hash.
 * Supports bcrypt and a legacy SHA-256 fallback (Edge-safe).
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  // Legacy SHA-256 hashes are 64 hex chars without `$`.
  if (/^[0-9a-f]{64}$/i.test(hash)) {
    const enc = new TextEncoder().encode(password);
    const buf = await crypto.subtle.digest("SHA-256", enc);
    const computed = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return computed === hash;
  }
  return bcrypt.compare(password, hash);
}