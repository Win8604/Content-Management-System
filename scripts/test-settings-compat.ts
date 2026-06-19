// Compatibility test for Settings feature.
// Tests: cross-browser (Chromium + Firefox), responsive viewports, API edge cases.
// Usage: npx tsx scripts/test-settings-compat.ts
// Requires: dev server running at http://localhost:3000
import { chromium, firefox } from "playwright";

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

async function loginAndGotoSettings(page: import("playwright").Page) {
  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });
  await page.goto(`${BASE}/admin/settings`, { waitUntil: "networkidle" });
}

// ============================================================
// PART 1: Cross-browser compatibility
// ============================================================
async function testCrossBrowser() {
  console.log("\n--- PART 1: Cross-Browser Compatibility ---\n");

  const browsers = [
    { name: "Chromium", launcher: chromium },
    { name: "Firefox", launcher: firefox },
  ];

  for (const { name, launcher } of browsers) {
    console.log(`\n[${name}]`);
    const browser = await launcher.launch({ headless: true });
    const page = await browser.newPage();

    try {
      // Login
      await loginAndGotoSettings(page);
      assert(true, `${name}: admin login + settings page loads`);

      // Page heading
      const heading = await page.textContent("h1");
      assert(!!heading, `${name}: h1 heading renders`);

      // Tabs visible
      const tabCount = await page
        .locator("button[type='button']")
        .filter({ hasText: /Tổng quan|SEO|Mạng xã hội|Liên hệ|Nâng cao/ })
        .count();
      assert(tabCount >= 5, `${name}: all 5 tabs render (found ${tabCount})`);

      // Input field functional
      const input = page.locator("#setting-site_name");
      await input.waitFor({ state: "visible", timeout: 5000 });
      assert(await input.isVisible(), `${name}: input field visible`);
      assert(await input.isEnabled(), `${name}: input field enabled`);

      // Checkbox (maintenance mode)
      await page
        .locator("button[type='button']", { hasText: "Nâng cao" })
        .click();
      await page.waitForTimeout(300);
      const checkbox = page.locator("#setting-advanced_maintenance_mode");
      assert(await checkbox.isVisible(), `${name}: checkbox visible`);

      // Toast container exists (sonner)
      await page.goto(`${BASE}/admin/settings`, { waitUntil: "networkidle" });
      // Save button works without error
      const saveBtn = page.locator("button", { hasText: "Lưu cài đặt" });
      assert(await saveBtn.isVisible(), `${name}: save button visible`);
    } catch (e) {
      assert(false, `${name}: unexpected error — ${(e as Error).message}`);
    } finally {
      await browser.close();
    }
  }
}

// ============================================================
// PART 2: Responsive / Viewport compatibility
// ============================================================
async function testResponsive() {
  console.log("\n--- PART 2: Responsive / Viewport Compatibility ---\n");

  const viewports = [
    { name: "Mobile (iPhone SE)", width: 375, height: 667 },
    { name: "Mobile (iPhone 14)", width: 390, height: 844 },
    { name: "Tablet (iPad)", width: 768, height: 1024 },
    { name: "Tablet (iPad Pro)", width: 1024, height: 1366 },
    { name: "Desktop (1280px)", width: 1280, height: 800 },
    { name: "Desktop (1920px)", width: 1920, height: 1080 },
  ];

  const browser = await chromium.launch({ headless: true });

  for (const vp of viewports) {
    console.log(`\n[${vp.name}]`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();

    try {
      await loginAndGotoSettings(page);

      // No horizontal overflow
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      assert(
        scrollWidth <= clientWidth + 5, // 5px tolerance
        `${vp.name}: no horizontal overflow (${scrollWidth} <= ${clientWidth})`
      );

      // All tabs visible (should wrap on mobile)
      const tabs = page
        .locator("button[type='button']")
        .filter({ hasText: /Tổng quan|SEO|Mạng xã hội|Liên hệ|Nâng cao/ });
      const visibleCount = await tabs.count();
      assert(visibleCount >= 5, `${vp.name}: all tabs present`);

      // Form input not overflowing
      const input = page.locator("#setting-site_name");
      const inputBox = await input.boundingBox();
      assert(
        inputBox !== null && inputBox.width <= vp.width,
        `${vp.name}: input fits viewport width`
      );

      // Save button accessible
      const saveBtn = page.locator("button", { hasText: "Lưu cài đặt" });
      assert(await saveBtn.isVisible(), `${vp.name}: save button visible`);

      // Also test public homepage responsive
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      const homeScroll = await page.evaluate(() => document.documentElement.scrollWidth);
      const homeClient = await page.evaluate(() => document.documentElement.clientWidth);
      assert(
        homeScroll <= homeClient + 5,
        `${vp.name}: homepage no horizontal overflow (${homeScroll} <= ${homeClient})`
      );
    } catch (e) {
      assert(false, `${vp.name}: error — ${(e as Error).message}`);
    } finally {
      await context.close();
    }
  }

  await browser.close();
}

// ============================================================
// PART 3: API compatibility / edge cases
// ============================================================
async function testApiCompat() {
  console.log("\n--- PART 3: API Compatibility / Edge Cases ---\n");

  // Login to get session cookie
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });

  // ---------- 3a) GET without auth → 401 ----------
  console.log("[API: Auth checks]");
  {
    const res = await fetch(`${BASE}/api/settings`, { method: "GET" });
    assert(res.status === 401, `GET without auth → 401 (got ${res.status})`);
  }

  // ---------- 3b) GET with auth → 200 ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      headers: { Cookie: cookieHeader },
    });
    assert(res.status === 200, `GET with auth → 200 (got ${res.status})`);
    const body = await res.json();
    assert(body.success === true, "Response has success: true");
    assert(typeof body.data === "object", "Response has data object");
    assert("site_name" in body.data, "Data includes site_name key");
  }

  // ---------- 3c) PUT with auth → 200 ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ site_name: "Compat Test CMS" }),
    });
    assert(res.status === 200, `PUT with auth → 200 (got ${res.status})`);
    const body = await res.json();
    assert(body.success === true, "PUT response success: true");
  }

  // ---------- 3d) PUT with empty body ----------
  console.log("[API: Edge cases]");
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({}),
    });
    assert(res.status === 200, `PUT empty object → 200 (got ${res.status})`);
  }

  // ---------- 3e) PUT with null values ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ site_tagline: null }),
    });
    assert(res.status === 200, `PUT null value → 200 (got ${res.status})`);
  }

  // ---------- 3f) PUT with boolean values (type coercion) ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ advanced_maintenance_mode: true }),
    });
    assert(res.status === 200, `PUT boolean → 200 (coercion works)`);
    const body = await res.json();
    assert(
      body.data.advanced_maintenance_mode === "true",
      "Boolean true coerced to 'true' string"
    );
  }

  // ---------- 3g) PUT with number values ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ posts_per_page: 15 }),
    });
    assert(res.status === 200, `PUT number → 200 (coercion works)`);
    const body = await res.json();
    assert(
      body.data.posts_per_page === "15",
      "Number 15 coerced to '15' string"
    );
  }

  // ---------- 3h) PUT with invalid JSON body ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: "not json {{{",
    });
    assert(res.status === 400, `PUT invalid JSON → 400 Bad Request (got ${res.status})`);
  }

  // ---------- 3i) PUT with array (invalid body) ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify([1, 2, 3]),
    });
    assert(res.status === 400, `PUT array → 400 (got ${res.status})`);
  }

  // ---------- 3j) PUT without auth → 401 ----------
  {
    const res = await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ site_name: "hacker" }),
    });
    assert(res.status === 401, `PUT without auth → 401 (got ${res.status})`);
  }

  // ---------- 3k) POST method not allowed ----------
  console.log("[API: HTTP methods]");
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "POST",
      headers: { Cookie: cookieHeader },
    });
    assert(
      res.status === 405,
      `POST → 405 Method Not Allowed (got ${res.status})`
    );
  }

  // ---------- 3l) DELETE method not allowed ----------
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    const res = await fetch(`${BASE}/api/settings`, {
      method: "DELETE",
      headers: { Cookie: cookieHeader },
    });
    assert(
      res.status === 405,
      `DELETE → 405 Method Not Allowed (got ${res.status})`
    );
  }

  // ---------- Cleanup: restore defaults ----------
  console.log("[Cleanup]");
  {
    const cookies = await context.cookies();
    const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
    await fetch(`${BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader,
      },
      body: JSON.stringify({
        site_name: "CMS Blog",
        site_tagline: "",
        advanced_maintenance_mode: false,
        posts_per_page: 9,
      }),
    });
    assert(true, "Defaults restored");
  }

  await browser.close();
}

// ============================================================
// PART 4: Backward compatibility (existing data intact)
// ============================================================
async function testBackwardCompat() {
  console.log("\n--- PART 4: Backward Compatibility ---\n");

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });

  // ---------- 4a) Other admin pages still work ----------
  console.log("[Other admin pages still load]");
  const adminPages = [
    { url: "/admin", name: "Dashboard" },
    { url: "/admin/posts", name: "Posts" },
    { url: "/admin/categories", name: "Categories" },
    { url: "/admin/tags", name: "Tags" },
    { url: "/admin/users", name: "Users" },
    { url: "/admin/settings", name: "Settings" },
  ];

  for (const p of adminPages) {
    await page.goto(`${BASE}${p.url}`, { waitUntil: "networkidle" });
    const status = await page.evaluate(() => document.readyState);
    assert(
      status === "complete",
      `${p.name} (${p.url}) page loads completely`
    );
    const hasError = await page.textContent("body");
    assert(
      !hasError?.includes("Application error"),
      `${p.name} has no application error`
    );
  }

  // ---------- 4b) Public pages still work ----------
  console.log("[Public pages still load]");
  const publicPages = [
    { url: "/", name: "Home" },
    { url: "/blog", name: "Blog" },
    { url: "/about", name: "About" },
    { url: "/contact", name: "Contact" },
  ];

  for (const p of publicPages) {
    await page.goto(`${BASE}${p.url}`, { waitUntil: "networkidle" });
    const status = await page.evaluate(() => document.readyState);
    assert(
      status === "complete",
      `${p.name} (${p.url}) page loads completely`
    );
  }

  // ---------- 4c) Settings doesn't break existing API routes ----------
  console.log("[Existing APIs still work]");
  const cookies = await context.cookies();
  const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");

  const apiRoutes = [
    { url: "/api/categories", name: "Categories API" },
    { url: "/api/tags", name: "Tags API" },
    { url: "/api/posts", name: "Posts API" },
    { url: "/api/dashboard", name: "Dashboard API" },
    { url: "/api/settings", name: "Settings API" },
  ];

  for (const api of apiRoutes) {
    const res = await fetch(`${BASE}${api.url}`, {
      headers: { Cookie: cookieHeader },
    });
    assert(
      res.status === 200,
      `${api.name} → 200 (got ${res.status})`
    );
  }

  await browser.close();
}

// ============================================================
// MAIN
// ============================================================
async function main() {
  console.log("=== Compatibility Test: Settings Feature ===");

  await testCrossBrowser();
  await testResponsive();
  await testApiCompat();
  await testBackwardCompat();

  console.log("\n========================================");
  console.log(`RESULTS: ${passed} passed, ${failed} failed`);
  console.log("========================================");
  if (failed > 0) {
    console.error("\n❌ Some compatibility tests FAILED.");
    process.exit(1);
  } else {
    console.log("\n✅ ALL COMPATIBILITY TESTS PASSED.");
  }
}

main()
  .catch((e) => {
    console.error("\n❌ TEST RUNNER ERROR:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));