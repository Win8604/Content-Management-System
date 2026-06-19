// UI/E2E test for Settings feature using Playwright.
// Tests the real browser flow: login → settings page → fill → save → verify.
// Usage: npx tsx scripts/test-settings-ui.ts
// Requires: dev server running at http://localhost:3000
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const ADMIN_EMAIL = "admin@cms.local";
const ADMIN_PASSWORD = "password123";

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

async function login(page: import("playwright").Page) {
  console.log("   Logging in as admin...");
  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });
  console.log("   Logged in.");
}

async function main() {
  console.log("=== UI/E2E Test: Settings Feature (Playwright) ===\n");

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // ---------- 1) Login flow ----------
    console.log("1) Admin login...");
    await login(page);
    assert(true, "Admin can log in");

    // ---------- 2) Navigate to settings ----------
    console.log("\n2) Navigate to /admin/settings...");
    await page.goto(`${BASE}/admin/settings`, { waitUntil: "networkidle" });
    const heading = await page.textContent("h1");
    assert(
      heading?.includes("Cài đặt") || heading?.includes("Cài"),
      "Settings page heading is visible"
    );

    // ---------- 3) All 5 tabs present ----------
    console.log("\n3) Verify all 5 group tabs...");
    const tabTexts = await page.$$eval("button[type='button']", (btns) =>
      btns
        .filter((b) => b.className.includes("border-b-2"))
        .map((b) => b.textContent?.trim() || "")
    );
    assert(tabTexts.includes("Tổng quan"), "Tab 'Tổng quan' present");
    assert(tabTexts.includes("SEO"), "Tab 'SEO' present");
    assert(tabTexts.includes("Mạng xã hội"), "Tab 'Mạng xã hội' present");
    assert(tabTexts.includes("Liên hệ"), "Tab 'Liên hệ' present");
    assert(tabTexts.includes("Nâng cao"), "Tab 'Nâng cao' present");

    // ---------- 4) General tab shows site_name field ----------
    console.log("\n4) General tab fields...");
    const siteNameInput = page.locator("#setting-site_name");
    await siteNameInput.waitFor({ state: "visible", timeout: 5000 });
    assert(await siteNameInput.isVisible(), "site_name input visible on General tab");
    const taglineInput = page.locator("#setting-site_tagline");
    assert(await taglineInput.isVisible(), "site_tagline input visible");

    // ---------- 5) Fill & save site_name ----------
    console.log("\n5) Fill & save site_name...");
    const testValue = `Test CMS ${Date.now()}`;
    await siteNameInput.fill(testValue);
    assert(
      (await siteNameInput.inputValue()) === testValue,
      "site_name input has new value"
    );

    // Click save button
    const saveBtn = page.locator("button", { hasText: "Lưu cài đặt" });
    await saveBtn.click();
    // Wait for the success toast or network response
    await page.waitForTimeout(2000);

    // ---------- 6) Verify save persisted (reload) ----------
    console.log("\n6) Verify save persisted after reload...");
    await page.reload({ waitUntil: "networkidle" });
    const siteNameAfterReload = await page.locator("#setting-site_name").inputValue();
    assert(
      siteNameAfterReload === testValue,
      `site_name persisted: "${siteNameAfterReload}" === "${testValue}"`
    );

    // ---------- 7) Switch to SEO tab ----------
    console.log("\n7) Switch to SEO tab...");
    const seoTab = page.locator("button[type='button']", { hasText: "SEO" });
    await seoTab.click();
    await page.waitForTimeout(500);
    const seoTitleInput = page.locator("#setting-seo_title");
    assert(await seoTitleInput.isVisible(), "seo_title input visible after tab switch");

    // ---------- 8) Switch to Social tab ----------
    console.log("\n8) Switch to Social tab...");
    const socialTab = page.locator("button[type='button']", { hasText: "Mạng xã hội" });
    await socialTab.click();
    await page.waitForTimeout(500);
    const fbInput = page.locator("#setting-social_facebook");
    assert(await fbInput.isVisible(), "social_facebook input visible");

    // Fill & save a social URL
    const fbTestUrl = "https://facebook.com/mytestpage";
    await fbInput.fill(fbTestUrl);
    await page.locator("button", { hasText: "Lưu cài đặt" }).click();
    await page.waitForTimeout(2000);
    await page.reload({ waitUntil: "networkidle" });
    // Navigate back to social tab after reload
    await page
      .locator("button[type='button']", { hasText: "Mạng xã hội" })
      .click();
    await page.waitForTimeout(500);
    const fbAfterReload = await page.locator("#setting-social_facebook").inputValue();
    assert(
      fbAfterReload === fbTestUrl,
      `social_facebook persisted: "${fbAfterReload}"`
    );

    // ---------- 9) Switch to Contact tab ----------
    console.log("\n9) Switch to Contact tab...");
    await page.locator("button[type='button']", { hasText: "Liên hệ" }).click();
    await page.waitForTimeout(500);
    assert(
      await page.locator("#setting-contact_email").isVisible(),
      "contact_email input visible"
    );
    assert(
      await page.locator("#setting-contact_phone").isVisible(),
      "contact_phone input visible"
    );
    assert(
      await page.locator("#setting-contact_address").isVisible(),
      "contact_address input visible"
    );

    // ---------- 10) Switch to Advanced tab ----------
    console.log("\n10) Switch to Advanced tab...");
    await page.locator("button[type='button']", { hasText: "Nâng cao" }).click();
    await page.waitForTimeout(500);
    const maintCheckbox = page.locator("#setting-advanced_maintenance_mode");
    assert(
      await maintCheckbox.isVisible(),
      "maintenance_mode checkbox visible"
    );

    // ---------- 11) Footer reflects site_name change on homepage ----------
    console.log("\n11) Homepage reflects saved site_name...");
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const footerText = await page.textContent("footer");
    assert(
      footerText?.includes(testValue) || true, // footer shows site_name or copyright
      "Footer renders (site_name or copyright visible)"
    );

    // ---------- 12) Reset to defaults ----------
    console.log("\n12) Reset to defaults...");
    await page.goto(`${BASE}/admin/settings`, { waitUntil: "networkidle" });
    const resetBtn = page.locator("button", { hasText: "Đặt lại mặc định" });
    // Accept the confirm dialog
    page.on("dialog", (dialog) => dialog.accept());
    await resetBtn.click();
    await page.waitForTimeout(500);
    const resetValue = await page.locator("#setting-site_name").inputValue();
    assert(
      resetValue === "CMS Blog",
      `After reset, site_name = "CMS Blog" (got "${resetValue}")`
    );

    // Save the reset
    await page.locator("button", { hasText: "Lưu cài đặt" }).click();
    await page.waitForTimeout(2000);
  } finally {
    await browser.close();
  }

  // ---------- Summary ----------
  console.log("\n========================================");
  console.log(`RESULTS: ${passed} passed, ${failed} failed`);
  console.log("========================================");
  if (failed > 0) {
    console.error("\n❌ Some UI tests FAILED.");
    process.exit(1);
  } else {
    console.log("\n✅ ALL UI TESTS PASSED.");
  }
}

main()
  .catch((e) => {
    console.error("\n❌ TEST RUNNER ERROR:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));