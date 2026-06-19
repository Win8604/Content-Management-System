import { prisma } from "@/lib/prisma";

export const SettingRepository = {
  async findAll(): Promise<Map<string, string>> {
    const rows = await prisma.setting.findMany();
    const map = new Map<string, string>();
    for (const r of rows) {
      if (r.settingValue !== null) {
        map.set(r.settingKey, r.settingValue);
      }
    }
    return map;
  },

  async findByKeys(keys: string[]): Promise<Map<string, string>> {
    if (keys.length === 0) return new Map();
    const rows = await prisma.setting.findMany({
      where: { settingKey: { in: keys } },
    });
    const map = new Map<string, string>();
    for (const r of rows) {
      if (r.settingValue !== null) {
        map.set(r.settingKey, r.settingValue);
      }
    }
    return map;
  },

  async upsertMany(items: { key: string; value: string }[]): Promise<void> {
    // Use a transaction to batch upserts efficiently.
    await prisma.$transaction(
      items.map((item) =>
        prisma.setting.upsert({
          where: { settingKey: item.key },
          update: { settingValue: item.value },
          create: { settingKey: item.key, settingValue: item.value },
        })
      )
    );
  },

  async upsert(key: string, value: string): Promise<void> {
    await prisma.setting.upsert({
      where: { settingKey: key },
      update: { settingValue: value },
      create: { settingKey: key, settingValue: value },
    });
  },
};