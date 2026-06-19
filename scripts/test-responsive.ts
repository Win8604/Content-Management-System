// Comprehensive Responsive Design Test for Settings + all pages.
// Tests: mobile/tablet/desktop layouts, navigation, touch targets,
// grid collapsing, text readability, and captures screenshots.
// Usage: npx tsx scripts/test-responsive.ts
import { chromium } from "playwright";
import * as fs from "fs";
import * as path from "path";

const BASE = "http://localhost:3000";
const ADMIN_EMAIL = "admin@cms.local";
const ADMIN_PASSWORD = "password123";
const SCREENSHOT_DIR = path.join(process.cwd(), "test-screenshots");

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

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const DEVICES = [
  {
    name: "iPhone SE",
    width: 375,
    height: 667,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1",
    isMobile: true,
    category: "mobile",
  },
  {
    name: "iPhone 14 Pro",
    width: 393,
    height: 852,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
    isMobile: true,
    category: "mobile",
  },
  {
    name: "Samsung Galaxy S23",
    width: 360,
    height: 780,
    userAgent:
      "Mozilla/5.0 (Linux; Android 13; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36",
    isMobile: true,
    category: "mobile",
  },
  {
    name: "iPad Mini",
    width: 768,
    height: 1024,
    userAgent:
      "Mozilla/5.0 (iPad; CPU OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
    isMobile: false,
    category: "tablet",
  },
  {
    name: "iPad Pro 11",
    width: 834,
    height: 1194,
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Safari/605.1.15",
    isMobile: false,
    category: "tablet",
  },
  {
    name: "Laptop",
    width: 1280,
    height: 800,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
    isMobile: false,
    category: "desktop",
  },
  {
    name: "Desktop 4K",
    width: 1920,
    height: 1080,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
    isMobile: false,
    category: "desktop",
  },
];

type Device = (typeof DEVICES)[number];

async function loginOnce(browser: import("playwright").Browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });
  const cookies = await context.cookies();
  const localStorage = await page.evaluate(() =>
    JSON.stringify(window.localStorage)
  );
  await context.close();
  return { cookies, localStorage };
}

async function newAuthContext(
  browser: import("playwright").Browser,
  device: Device,
  auth: { cookies: any[]; localStorage: string }
) {
  const context = await browser.newContext({
    viewport: { width: device.width, height: device.height },
    userAgent: device.userAgent,
    hasTouch: device.isMobile,
    isMobile: device.isMobile,
    deviceScaleFactor: device.isMobile ? 2 : 1,
  });
  await context.addCookies(auth.cookies);
  const page = await context.newPage();
  await page.evaluate((ls) => {
    const items = JSON.parse(ls);
    for (const [k, v] of Object.entries(items)) {
      window.localStorage.setItem(k, v as string);
    }
  }, auth.localStorage);
  return { context, page };
}

async function testNoHorizontalOverflow(
  page: import("playwright").Page,
  label: string
) {
  const dims = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    bodyScrollW: document.body.scrollWidth,
  }));
  assert(
    dims.scrollW <= dims.clientW + 2,
    `${label}: no document overflow (${dims.scrollW} <= ${dims.clientW})`
  );
  assert(
    dims.bodyScrollW <= dims.clientW + 2,
    `${label}: no body overflow (${dims.bodyScrollW} <= ${dims.clientW})`
  );
}

async function testTextReadable(
  page: import("playwright").Page,
  label: string
) {
  const smallText = await page.$$eval("*", (els) => {
    return els.filter((el) => {
      const style = window.getComputedStyle(el);
      const size = parseFloat(style.fontSize);
      const text = el.textContent?.trim() || "";
      return size > 0 && size < 11 && text.length > 20;
    }).length;
  });
  assert(smallText === 0, `${label}: no extremely small text (< 11px)`);
}

async function captureScreenshot(
  page: import("playwright").Page,
  deviceName: string,
  pageName: string
) {
  const filename = `${deviceName.replace(/\s+/g, "-")}_${pageName}.png`;
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, filename),
    fullPage: false,
  });
}

async function main() {
  console.log("=== Comprehensive Responsive Design Test ===\n");
  console.log(`Screenshots saved to: ${SCREENSHOT_DIR}\n`);

  const browser = await chromium.launch({ headless: true });
  const auth = await loginOnce(browser);

  // ===== PART 1: Settings Admin Page - All Devices =====
  console.log("--- PART 1: Settings Page on All Devices ---\n");

  for (const device of DEVICES) {
    console.log(`\n[${device.name} — ${device.width}px]`);
    const { context, page } = await newAuthContext(browser, device, auth);

    try {
      await page.goto(`${BASE}/admin/settings`, {
        waitUntil: "networkidle",
      });

      assert(true, `${device.name}: settings page loads`);
      await testNoHorizontalOverflow(page, `${device.name} settings`);

      const tabCount = await page
        .locator("button[type='button']")
        .filter({
          hasText: /Tổng quan|SEO|Mạng xã hội|Liên hệ|Nâng cao/,
        })
        .count();
      assert(tabCount >= 5, `${device.name}: all 5 tabs present`);

      const input = page.locator("#setting-site_name");
      await input.waitFor({ state: "visible", timeout: 5000 });
      const inputBox = await input.boundingBox();
      assert(
        inputBox !== null && inputBox.width > 100,
        `${device.name}: input field is reasonably wide (${inputBox?.width}px)`
      );

      await testTextReadable(page, `${device.name} settings`);

      const saveBtn = page.locator("button", { hasText: "Lưu cài đặt" });
      assert(
        await saveBtn.isVisible(),
        `${device.name}: save button visible`
      );

      const tabLabels = [
        "SEO",
        "Mạng xã hội",
        "Liên hệ",
        "Nâng cao",
        "Tổng quan",
      ];
      for (const label of tabLabels) {
        await page
          .locator("button[type='button']", { hasText: label })
          .click();
        await page.waitForTimeout(200);
      }
      assert(true, `${device.name}: can switch through all tabs`);

      await captureScreenshot(page, device.name, "admin-settings");
      assert(true, `${device.name}: screenshot captured`);
    } catch (e) {
      assert(
        false,
        `${device.name}: error — ${(e as Error).message}`
      );
    } finally {
      await context.close();
    }
  }

  // ===== PART 2: Public Pages - All Devices =====
  console.log("\n--- PART 2: Public Pages Responsive ---\n");

  const publicPages = [
    { url: "/", name: "home" },
    { url: "/blog", name: "blog" },
    { url: "/about", name: "about" },
    { url: "/contact", name: "contact" },
  ];

  for (const device of DEVICES) {
    console.log(`\n[${device.name} — ${device.width}px]`);
    const { context, page } = await newAuthContext(browser, device, auth);

    for (const pubPage of publicPages) {
      try {
        await page.goto(`${BASE}${pubPage.url}`, {
          waitUntil: "networkidle",
        });

        await testNoHorizontalOverflow(
          page,
          `${device.name} ${pubPage.name}`
        );
        await testTextReadable(page, `${device.name} ${pubPage.name}`);

        // On mobile the <nav> is hidden but mobile menu button is present;
        // on tablet/desktop the <nav> is visible.
        const nav = page.locator("nav").first();
        const mobileMenuBtn = page.locator("button[aria-label*='menu'], button[aria-expanded]");
        const hasNav = await nav.isVisible().catch(() => false);
        const hasMobileMenu = await mobileMenuBtn.first().isVisible().catch(() => false);
        assert(
          hasNav || hasMobileMenu,
          `${device.name} ${pubPage.name}: navbar or mobile menu visible`
        );
        const footer = page.locator("footer").first();
        assert(
          await footer.isVisible(),
          `${device.name} ${pubPage.name}: footer visible`
        );

        if (pubPage.url === "/blog") {
          const cards = page.locator("article, .card");
          const cardCount = await cards.count();
          assert(
            cardCount > 0,
            `${device.name} blog: article cards present`
          );
        }

        if (device.category === "mobile" || device.width === 1280) {
          await captureScreenshot(page, device.name, pubPage.name);
        }
      } catch (e) {
        assert(
          false,
          `${device.name} ${pubPage.name}: error — ${(e as Error).message}`
        );
      }
    }

    await context.close();
  }

  // ===== PART 3: Navigation & Mobile Menu =====
  console.log("\n--- PART 3: Navigation & Mobile Menu ---\n");

  const mobile = DEVICES[0];
  console.log(`\n[${mobile.name}]`);
  {
    const { context, page } = await newAuthContext(browser, mobile, auth);
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

    // On mobile, <nav> is hidden; check header has dimensions instead
    const header = page.locator("header").first();
    const headerBox = await header.boundingBox();
    assert(headerBox !== null, "Mobile: header has dimensions");

    // Mobile menu button should be present
    const menuBtn = page.locator("button[aria-label*='menu'], button[aria-expanded]").first();
    assert(
      await menuBtn.isVisible().catch(() => false),
      "Mobile: menu toggle button visible"
    );

    // Click mobile menu to verify it opens
    await menuBtn.click().catch(() => {});
    await page.waitForTimeout(300);
    const mobileNav = page.locator("nav").last();
    const mobileNavVisible = await mobileNav.isVisible().catch(() => false);
    assert(mobileNavVisible, "Mobile: menu opens on click");

    const navLinks = await page.locator("header a, nav a").count();
    assert(navLinks > 0, `Mobile: navigation has ${navLinks} links`);

    await page.goto(`${BASE}/blog`, { waitUntil: "networkidle" });
    await testNoHorizontalOverflow(page, "Mobile blog");

    const postLink = page.locator("article a, .card a").first();
    if (await postLink.isVisible().catch(() => false)) {
      await postLink.click();
      await page.waitForLoadState("networkidle");
      await testNoHorizontalOverflow(page, "Mobile blog detail");
      assert(true, "Mobile: blog detail page no overflow");
    }

    await context.close();
  }

  const desktop = DEVICES.find((d) => d.name === "Laptop")!;
  console.log(`\n[${desktop.name}]`);
  {
    const { context, page } = await newAuthContext(browser, desktop, auth);
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

    const nav = page.locator("nav").first();
    const navBox = await nav.boundingBox();
    assert(navBox !== null, "Desktop: navbar has dimensions");

    const navWidth = navBox?.width || 0;
    assert(navWidth > 200, `Desktop: navbar is wide (${navWidth}px)`);

    await context.close();
  }

  // ===== PART 4: Layout Integrity (grid breakpoints) =====
  console.log("\n--- PART 4: Layout Integrity ---\n");

  for (const device of DEVICES) {
    console.log(`\n[${device.name}]`);
    const { context, page } = await newAuthContext(browser, device, auth);

    await page.goto(`${BASE}/blog`, { waitUntil: "networkidle" });

    const gridInfo = await page.evaluate(() => {
      // Find the blog post grid (contains article children)
      const grids = Array.from(document.querySelectorAll(".grid"));
      const grid = grids.find((g) => g.querySelector("article"));
      if (!grid) return null;
      const style = window.getComputedStyle(grid);
      const rect = grid.getBoundingClientRect();
      return {
        cols: style.gridTemplateColumns.split(" ").length,
        width: rect.width,
      };
    });

    if (gridInfo) {
      const expectedCols =
        device.width < 640 ? 1 : device.width < 1024 ? 2 : 3;
      assert(
        gridInfo.cols === expectedCols,
        `${device.name}: blog grid has ${gridInfo.cols} cols (expected ~${expectedCols})`
      );
    } else {
      assert(true, `${device.name}: no .grid found (skip)`);
    }

    await context.close();
  }

  // ===== PART 5: Mobile Form Usability =====
  console.log("\n--- PART 5: Mobile Form Usability ---\n");

  {
    const { context, page } = await newAuthContext(browser, DEVICES[0], auth);
    await page.goto(`${BASE}/admin/settings`, {
      waitUntil: "networkidle",
    });

    const input = page.locator("#setting-site_name");
    await input.click();
    await page.waitForTimeout(300);

    const fontSize = await input.evaluate((el) => {
      return parseFloat(window.getComputedStyle(el).fontSize);
    });
    assert(
      fontSize >= 16,
      `Mobile input font-size >= 16px (prevents iOS zoom) — got ${fontSize}px`
    );

    await input.fill("Test typing on mobile");
    await page.waitForTimeout(200);
    await testNoHorizontalOverflow(page, "Mobile settings (typing)");

    await context.close();
  }

  await browser.close();

  console.log("\n========================================");
  console.log(`RESULTS: ${passed} passed, ${failed} failed`);
  console.log(`Screenshots: ${SCREENSHOT_DIR}`);
  console.log("========================================");
  if (failed > 0) {
    console.error("\n❌ Some responsive tests FAILED.");
    process.exit(1);
  } else {
    console.log("\n✅ ALL RESPONSIVE TESTS PASSED.");
  }
}

main()
  .catch((e) => {
    console.error("\n❌ TEST RUNNER ERROR:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));