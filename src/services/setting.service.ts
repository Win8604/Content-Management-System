import { SettingRepository } from "@/repositories/setting.repository";
import { SETTING_DEFAULTS } from "@/config/settings";

// Simple in-memory cache. Settings rarely change, so cache for 60s.
let cache: Map<string, string> | null = null;
let cacheExpiry = 0;
const CACHE_TTL = 60_000; // 60 seconds

async function loadSettings(): Promise<Map<string, string>> {
  const now = Date.now();
  if (cache && now < cacheExpiry) {
    return cache;
  }
  const dbMap = await SettingRepository.findAll();
  // Merge DB values over defaults.
  const merged = new Map<string, string>(Object.entries(SETTING_DEFAULTS));
  for (const [k, v] of dbMap) {
    merged.set(k, v);
  }
  cache = merged;
  cacheExpiry = now + CACHE_TTL;
  return merged;
}

export const SettingService = {
  /** Clear the in-memory cache (call after updates). */
  clearCache(): void {
    cache = null;
    cacheExpiry = 0;
  },

  /** Get all settings as a plain object with defaults applied. */
  async getAll(): Promise<Record<string, string>> {
    const map = await loadSettings();
    return Object.fromEntries(map);
  },

  /** Get a single setting value (with default fallback). */
  async get(key: string): Promise<string> {
    const map = await loadSettings();
    return map.get(key) ?? SETTING_DEFAULTS[key] ?? "";
  },

  /** Get multiple settings at once (with defaults). */
  async getMany(keys: string[]): Promise<Record<string, string>> {
    const map = await loadSettings();
    const result: Record<string, string> = {};
    for (const k of keys) {
      result[k] = map.get(k) ?? SETTING_DEFAULTS[k] ?? "";
    }
    return result;
  },

  /** Get a boolean setting. */
  async getBoolean(key: string): Promise<boolean> {
    const val = await this.get(key);
    return val === "true" || val === "1" || val === "on";
  },

  /** Get a numeric setting. */
  async getNumber(key: string, fallback = 0): Promise<number> {
    const val = await this.get(key);
    const n = Number(val);
    return isNaN(n) ? fallback : n;
  },

  /** Update multiple settings at once. Only known keys are accepted. */
  async updateMany(items: Record<string, string>): Promise<void> {
    const known = new Set(Object.keys(SETTING_DEFAULTS));
    const valid = Object.entries(items).filter(
      ([key, value]) => known.has(key) && typeof value === "string"
    );
    if (valid.length === 0) return;
    await SettingRepository.upsertMany(
      valid.map(([key, value]) => ({ key, value }))
    );
    this.clearCache();
  },

  /** Update a single setting. */
  async update(key: string, value: string): Promise<void> {
    if (!Object.keys(SETTING_DEFAULTS).includes(key)) {
      throw new Error(`Setting key "${key}" không hợp lệ`);
    }
    await SettingRepository.upsert(key, value);
    this.clearCache();
  },
};