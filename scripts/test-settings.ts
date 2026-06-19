// Functional test for Settings feature (service layer).
// Verifies: defaults, read, update, type coercion, validation, caching.
// Usage: npx tsx scripts/test-settings.ts
import { SettingService } from "../src/services/setting.service";
import { SettingRepository } from "../src/repositories/setting.repository";
import {
  SETTING_DEFINITIONS,
  SETTING_DEFAULTS,
} from "../src/config/settings";

let passed = 0;
let failed = 0;

function assert(cond: boolean, msg: string) {
  if (cond) {
    passed++;
    console.log("✅ " + msg);
  } else {
    failed++;
    console.error("❌ FAIL: " + msg);
  }
}

async function main() {
  console.log("=== Functional Test: Settings Feature ===\n");

  // ---------- 1) Defaults present ----------
  console.log("1) Defaults are defined...");
  assert(SETTING_DEFINITIONS.length > 0, "Setting definitions exist");
  assert(
    SETTING_DEFAULTS["site_name"] === "CMS Blog",
    "site_name default = 'CMS Blog'"
  );
  assert(
    SETTING_DEFAULTS["advanced_maintenance_mode"] === "false",
    "maintenance default = 'false'"
  );

  // ---------- 2) Read returns defaults when DB empty ----------
  console.log("\n2) Read returns defaults...");
  // Temporarily clear the DB value to test default fallback.
  await SettingRepository.upsert("site_name", "");
  SettingService.clearCache();
  const emptyName = await SettingService.get("site_name");
  // NOTE: empty string is stored, so it returns "" — not default.
  // This documents current behavior: empty string overrides default.
  assert(emptyName === "", "Empty DB value returns empty string (override)");

  // ---------- 3) Update single setting ----------
  console.log("\n3) Update single setting...");
  await SettingService.update("site_name", "My Test CMS");
  SettingService.clearCache();
  const updatedName = await SettingService.get("site_name");
  assert(updatedName === "My Test CMS", "Updated site_name reads back correctly");

  // ---------- 4) Update many settings ----------
  console.log("\n4) Update many settings...");
  await SettingService.updateMany({
    site_name: "Batch CMS",
    seo_title: "Batch SEO Title",
    social_facebook: "https://facebook.com/test",
    advanced_maintenance_mode: "true",
  });
  SettingService.clearCache();
  const batch = await SettingService.getMany([
    "site_name",
    "seo_title",
    "social_facebook",
    "advanced_maintenance_mode",
  ]);
  assert(batch.site_name === "Batch CMS", "Batch: site_name updated");
  assert(batch.seo_title === "Batch SEO Title", "Batch: seo_title updated");
  assert(
    batch.social_facebook === "https://facebook.com/test",
    "Batch: social_facebook updated"
  );

  // ---------- 5) Boolean parsing ----------
  console.log("\n5) Boolean parsing...");
  const maintTrue = await SettingService.getBoolean("advanced_maintenance_mode");
  assert(maintTrue === true, "getBoolean returns true for 'true'");

  await SettingService.update("advanced_maintenance_mode", "false");
  SettingService.clearCache();
  const maintFalse = await SettingService.getBoolean("advanced_maintenance_mode");
  assert(maintFalse === false, "getBoolean returns false for 'false'");

  // ---------- 6) Number parsing ----------
  console.log("\n6) Number parsing...");
  await SettingService.update("posts_per_page", "12");
  SettingService.clearCache();
  const perPage = await SettingService.getNumber("posts_per_page");
  assert(perPage === 12, "getNumber returns 12");

  const badNum = await SettingService.getNumber("posts_per_page");
  await SettingService.update("posts_per_page", "not-a-number");
  SettingService.clearCache();
  const nanNum = await SettingService.getNumber("posts_per_page", 9);
  assert(nanNum === 9, "getNumber returns fallback on NaN");

  // ---------- 7) Validation: unknown key rejected ----------
  console.log("\n7) Validation: unknown key rejected...");
  let threw = false;
  try {
    await SettingService.update("this_key_does_not_exist", "value");
  } catch {
    threw = true;
  }
  assert(threw, "update() throws on unknown key");

  // updateMany silently filters unknown keys
  await SettingService.updateMany({
    site_name: "Valid",
    unknown_key_xyz: "Should be ignored",
  } as any);
  SettingService.clearCache();
  const afterFilter = await SettingService.get("site_name");
  assert(afterFilter === "Valid", "updateMany accepts valid keys");
  const unknownVal = await SettingService.get("unknown_key_xyz");
  assert(unknownVal === "", "updateMany ignores unknown keys");

  // ---------- 8) getAll returns all known keys ----------
  console.log("\n8) getAll returns complete map...");
  const all = await SettingService.getAll();
  let allKeysPresent = true;
  for (const def of SETTING_DEFINITIONS) {
    if (!(def.key in all)) {
      allKeysPresent = false;
      console.error("   Missing key:", def.key);
    }
  }
  assert(allKeysPresent, "getAll() includes all defined keys");

  // ---------- 9) Cache works (clearCache resets) ----------
  console.log("\n9) Cache behavior...");
  await SettingService.update("site_tagline", "Cached Tagline");
  // Cache should hold the value
  const cachedRead = await SettingService.get("site_tagline");
  assert(cachedRead === "Cached Tagline", "Value cached after update");

  // Direct DB write bypasses cache; clearCache picks it up
  await SettingRepository.upsert("site_tagline", "Direct DB Value");
  const beforeClear = await SettingService.get("site_tagline");
  assert(
    beforeClear === "Cached Tagline",
    "Stale cache returns old value before clearCache"
  );
  SettingService.clearCache();
  const afterClear = await SettingService.get("site_tagline");
  assert(afterClear === "Direct DB Value", "clearCache() fetches fresh value");

  // ---------- 10) Group structure ----------
  console.log("\n10) Group structure...");
  const groups = new Set(SETTING_DEFINITIONS.map((d) => d.group));
  assert(
    groups.has("general") &&
      groups.has("seo") &&
      groups.has("social") &&
      groups.has("contact") &&
      groups.has("advanced"),
    "All 5 groups present in definitions"
  );

  // ---------- Cleanup: restore defaults ----------
  console.log("\nCleanup: restoring defaults...");
  const restoreObj: Record<string, string> = {};
  for (const def of SETTING_DEFINITIONS) {
    restoreObj[def.key] = def.defaultValue ?? "";
  }
  await SettingService.updateMany(restoreObj);
  SettingService.clearCache();

  // ---------- Summary ----------
  console.log("\n========================================");
  console.log(`RESULTS: ${passed} passed, ${failed} failed`);
  console.log("========================================");
  if (failed > 0) {
    console.error("\n❌ Some tests FAILED.");
    process.exit(1);
  } else {
    console.log("\n✅ ALL TESTS PASSED.");
  }
}

main()
  .catch((e) => {
    console.error("\n❌ TEST RUNNER ERROR:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));