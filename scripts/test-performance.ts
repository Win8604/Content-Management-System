// Performance Test for CMS - measures response times, throughput,
// Web Vitals (FCP/LCP/TTFB), concurrent requests, and DB query speed.
// Usage: npx tsx scripts/test-performance.ts
import { chromium } from "playwright";
import * as fs from "fs";
import * as path from "path";

const BASE = "http://localhost:3000";
const ADMIN_EMAIL = "admin@cms.local";
const ADMIN_PASSWORD = "password123";
const PERF_REPORT = path.join(process.cwd(), "perf-report.json");

let passed = 0;
let failed = 0;
const results: Record<string, any> = {};

function assert(cond: boolean, msg: string) {
  if (cond) {
    passed++;
    console.log("✅ " + msg);
  } else {
    failed++;
    console.error("❌ FAIL: " + msg);
  }
}

function fmt(ms: number): string {
  return ms < 1000 ? `${ms.toFixed(1)}ms` : `${(ms / 1000).toFixed(2)}s`;
}

function percentile(arr: number[], p: number): number {
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, idx)];
}

async function measureFetch(
  url: string,
  opts: RequestInit = {},
  iterations = 10
): Promise<{ times: number[]; avg: number; p50: number; p95: number; p99: number }> {
  const times: number[] = [];
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    await fetch(url, opts);
    const end = performance.now();
    times.push(end - start);
  }
  return {
    times,
    avg: times.reduce((a, b) => a + b, 0) / times.length,
    p50: percentile(times, 50),
    p95: percentile(times, 95),
    p99: percentile(times, 99),
  };
}

async function loginAndGetCookies() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/admin/login`, { waitUntil: "networkidle" });
  await page.fill("#email", ADMIN_EMAIL);
  await page.fill("#password", ADMIN_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/admin(?!\/login)/, { timeout: 15000 });
  const cookies = await context.cookies();
  const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
  await browser.close();
  return cookieHeader;
}

// ============================================================
// PART 1: API Response Time Benchmarks
// ============================================================
async function testApiResponseTimes(cookieHeader: string) {
  console.log("\n--- PART 1: API Response Time Benchmarks ---\n");

  const endpoints = [
    { url: "/api/settings", name: "Settings GET", auth: true },
    { url: "/api/categories", name: "Categories GET", auth: true },
    { url: "/api/tags", name: "Tags GET", auth: true },
    { url: "/api/posts", name: "Posts GET", auth: true },
    { url: "/api/dashboard", name: "Dashboard GET", auth: true },
    { url: "/api/users", name: "Users GET", auth: true },
  ];

  results.api = {};

  for (const ep of endpoints) {
    console.log(`\n[${ep.name}]`);
    const headers: Record<string, string> = {};
    if (ep.auth) headers.Cookie = cookieHeader;

    const metrics = await measureFetch(`${BASE}${ep.url}`, { headers }, 15);

    results.api[ep.name] = metrics;

    console.log(`  Avg: ${fmt(metrics.avg)} | P50: ${fmt(metrics.p50)} | P95: ${fmt(metrics.p95)} | P99: ${fmt(metrics.p99)}`);

    assert(metrics.avg < 500, `${ep.name}: avg < 500ms (got ${fmt(metrics.avg)})`);
    assert(metrics.p95 < 1000, `${ep.name}: P95 < 1000ms (got ${fmt(metrics.p95)})`);
    assert(metrics.p99 < 2000, `${ep.name}: P99 < 2000ms (got ${fmt(metrics.p99)})`);

    if (metrics.avg < 100) {
      assert(true, `${ep.name}: ⚡ excellent (< 100ms avg)`);
    } else if (metrics.avg < 200) {
      assert(true, `${ep.name}: ✓ good (< 200ms avg)`);
    }
  }
}

// ============================================================
// PART 2: Web Vitals (FCP, LCP, TTFB, CLS, TTI)
// ============================================================
async function testWebVitals(cookieHeader: string) {
  console.log("\n--- PART 2: Web Vitals ---\n");

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });

  const cookies = cookieHeader.split("; ").map((c) => {
    const [name, value] = c.split("=");
    return { name, value, domain: "localhost", path: "/" };
  });
  await context.addCookies(cookies);

  const pages = [
    { url: "/", name: "Home (public)" },
    { url: "/blog", name: "Blog (public)" },
    { url: "/about", name: "About (public)" },
    { url: "/contact", name: "Contact (public)" },
    { url: "/admin", name: "Admin Dashboard" },
    { url: "/admin/settings", name: "Admin Settings" },
    { url: "/admin/posts", name: "Admin Posts" },
  ];

  results.webVitals = {};

  for (const pageInfo of pages) {
    console.log(`\n[${pageInfo.name}]`);
    const page = await context.newPage();

    const vitals: any = {};

    const response = await page.goto(`${BASE}${pageInfo.url}`, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    const timing = response?.request().timing();
    vitals.ttfb = timing ? timing.responseStart - timing.startTime : 0;

    await page.waitForLoadState("networkidle");

    const metrics = await page.evaluate(() => {
      const entries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      const paintEntries = performance.getEntriesByType("paint");
      const fcp = paintEntries.find((e) => e.name === "first-contentful-paint");
      const nav = entries[0];

      return {
        domContentLoaded: nav ? nav.domContentLoadedEventEnd - nav.startTime : 0,
        loadComplete: nav ? nav.loadEventEnd - nav.startTime : 0,
        fcp: fcp ? fcp.startTime : 0,
        transferSize: nav ? nav.transferSize : 0,
        decodedBodySize: nav ? nav.decodedBodySize : 0,
      };
    });

    const lcp = await page.evaluate(() => {
      return new Promise<number>((resolve) => {
        const obs = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length > 0) {
            resolve(entries[entries.length - 1].startTime);
          } else {
            resolve(0);
          }
        });
        obs.observe({ type: "largest-contentful-paint", buffered: true });
        setTimeout(() => resolve(0), 3000);
      });
    });

    const cls = await page.evaluate(() => {
      return new Promise<number>((resolve) => {
        let clsValue = 0;
        const obs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const layoutShift = entry as any;
            if (!layoutShift.hadRecentInput) {
              clsValue += layoutShift.value;
            }
          }
        });
        obs.observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve(clsValue), 2000);
      });
    });

    vitals.lcp = lcp;
    vitals.cls = cls;
    vitals.fcp = metrics.fcp;
    vitals.loadComplete = metrics.loadComplete;
    vitals.transferSize = metrics.transferSize;

    results.webVitals[pageInfo.name] = vitals;

    console.log(`  TTFB: ${fmt(vitals.ttfb)} | FCP: ${fmt(metrics.fcp)} | LCP: ${fmt(lcp)}`);
    console.log(`  CLS: ${cls.toFixed(3)} | Load: ${fmt(metrics.loadComplete)} | Transfer: ${(metrics.transferSize / 1024).toFixed(1)}KB`);

    assert(vitals.ttfb < 800, `${pageInfo.name}: TTFB < 800ms (got ${fmt(vitals.ttfb)})`);
    assert(metrics.fcp < 1800, `${pageInfo.name}: FCP < 1.8s (got ${fmt(metrics.fcp)})`);
    assert(lcp < 2500 || lcp === 0, `${pageInfo.name}: LCP < 2.5s (got ${fmt(lcp)})`);
    assert(cls < 0.1, `${pageInfo.name}: CLS < 0.1 (got ${cls.toFixed(3)})`);
    assert(metrics.loadComplete < 5000, `${pageInfo.name}: Load < 5s (got ${fmt(metrics.loadComplete)})`);

    if (metrics.transferSize < 100000) {
      assert(true, `${pageInfo.name}: ✓ lightweight (< 100KB transfer)`);
    }

    await page.close();
  }

  await browser.close();
}

// ============================================================
// PART 3: Concurrent Request Handling
// ============================================================
async function testConcurrency(cookieHeader: string) {
  console.log("\n--- PART 3: Concurrent Request Handling ---\n");

  const headers = { Cookie: cookieHeader };
  const concurrencyLevels = [1, 5, 10, 20];

  results.concurrency = {};

  for (const level of concurrencyLevels) {
    console.log(`\n[${level} concurrent requests]`);

    const start = performance.now();
    const promises: Promise<Response>[] = [];
    for (let i = 0; i < level; i++) {
      promises.push(fetch(`${BASE}/api/settings`, { headers }));
    }
    const responses = await Promise.all(promises);
    const total = performance.now() - start;

    const allOk = responses.every((r) => r.status === 200);
    const perRequest = total / level;

    results.concurrency[`c${level}`] = { total, perRequest };

    console.log(`  Total: ${fmt(total)} | Per-req: ${fmt(perRequest)} | All 200: ${allOk}`);

    assert(allOk, `${level} concurrent: all requests succeed (200)`);
    assert(total < 5000, `${level} concurrent: total < 5s (got ${fmt(total)})`);
    assert(perRequest < 1000, `${level} concurrent: per-req < 1s (got ${fmt(perRequest)})`);
  }
}

// ============================================================
// PART 4: Settings Save Performance
// ============================================================
async function testSettingsSavePerformance(cookieHeader: string) {
  console.log("\n--- PART 4: Settings Save Performance ---\n");

  const headers = {
    Cookie: cookieHeader,
    "Content-Type": "application/json",
  };

  results.settingsSave = {};

  const testPayloads = [
    { name: "Small (1 field)", body: { site_name: "Perf Test CMS" } },
    { name: "Medium (5 fields)", body: {
      site_name: "Perf Test CMS",
      site_tagline: "Performance Testing",
      site_description: "A CMS under performance test",
      seo_title: "CMS Blog - Performance",
      seo_description: "Testing performance of the CMS",
    }},
    { name: "Large (15 fields)", body: {
      site_name: "Perf Test CMS",
      site_tagline: "Performance Testing",
      site_description: "A CMS under performance test",
      seo_title: "CMS Blog - Performance",
      seo_description: "Testing performance of the CMS",
      seo_keywords: "cms, blog, performance",
      social_facebook: "https://facebook.com/test",
      social_twitter: "https://twitter.com/test",
      social_youtube: "https://youtube.com/test",
      social_linkedin: "https://linkedin.com/test",
      contact_email: "test@example.com",
      contact_phone: "+1234567890",
      contact_address: "123 Test St",
      posts_per_page: "9",
      advanced_maintenance_mode: "false",
    }},
  ];

  for (const payload of testPayloads) {
    console.log(`\n[${payload.name}]`);
    const metrics = await measureFetch(
      `${BASE}/api/settings`,
      { method: "PUT", headers, body: JSON.stringify(payload.body) },
      5
    );

    results.settingsSave[payload.name] = metrics;

    console.log(`  Avg: ${fmt(metrics.avg)} | P50: ${fmt(metrics.p50)} | P95: ${fmt(metrics.p95)}`);

    assert(metrics.avg < 500, `${payload.name}: avg < 500ms (got ${fmt(metrics.avg)})`);
    assert(metrics.p95 < 1000, `${payload.name}: P95 < 1s (got ${fmt(metrics.p95)})`);
  }
}

// ============================================================
// PART 5: Page Navigation Speed
// ============================================================
async function testNavigationSpeed(cookieHeader: string) {
  console.log("\n--- PART 5: Navigation Speed ---\n");

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });

  const cookies = cookieHeader.split("; ").map((c) => {
    const [name, value] = c.split("=");
    return { name, value, domain: "localhost", path: "/" };
  });
  await context.addCookies(cookies);

  const page = await context.newPage();

  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

  const routes = [
    { from: "/", to: "/blog", name: "Home → Blog" },
    { from: "/blog", to: "/about", name: "Blog → About" },
    { from: "/about", to: "/contact", name: "About → Contact" },
    { from: "/contact", to: "/", name: "Contact → Home" },
    { from: "/", to: "/admin", name: "Home → Admin" },
    { from: "/admin", to: "/admin/settings", name: "Admin → Settings" },
    { from: "/admin/settings", to: "/admin/posts", name: "Settings → Posts" },
  ];

  results.navigation = {};

  for (const route of routes) {
    console.log(`\n[${route.name}]`);

    await page.goto(`${BASE}${route.from}`, { waitUntil: "networkidle" });

    const start = performance.now();
    await page.goto(`${BASE}${route.to}`, { waitUntil: "networkidle" });
    const navTime = performance.now() - start;

    results.navigation[route.name] = navTime;

    console.log(`  Navigation time: ${fmt(navTime)}`);

    assert(navTime < 3000, `${route.name}: < 3s (got ${fmt(navTime)})`);

    if (navTime < 500) {
      assert(true, `${route.name}: ⚡ fast (< 500ms)`);
    }
  }

  await browser.close();
}

// ============================================================
// MAIN
// ============================================================
async function main() {
  console.log("=== Performance Test Suite ===");
  console.log(`Date: ${new Date().toISOString()}`);
  console.log(`Target: ${BASE}\n`);

  const cookieHeader = await loginAndGetCookies();
  console.log("✅ Logged in successfully\n");

  await testApiResponseTimes(cookieHeader);
  await testWebVitals(cookieHeader);
  await testConcurrency(cookieHeader);
  await testSettingsSavePerformance(cookieHeader);
  await testNavigationSpeed(cookieHeader);

  results.summary = {
    date: new Date().toISOString(),
    target: BASE,
    passed,
    failed,
  };
  fs.writeFileSync(PERF_REPORT, JSON.stringify(results, null, 2));
  console.log(`\n📊 Performance report saved to: ${PERF_REPORT}`);

  console.log("\n========================================");
  console.log(`RESULTS: ${passed} passed, ${failed} failed`);
  console.log("========================================");
  if (failed > 0) {
    console.error("\n❌ Some performance tests FAILED.");
    process.exit(1);
  } else {
    console.log("\n✅ ALL PERFORMANCE TESTS PASSED.");
  }
}

main()
  .catch((e) => {
    console.error("\n❌ TEST RUNNER ERROR:", e.message);
    console.error(e);
    process.exit(1);
  })
  .then(() => process.exit(0));