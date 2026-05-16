#!/usr/bin/env node
/**
 * Lightweight SEO smoke checks against deployed or local SITE_URL.
 * Usage: SITE_URL=http://localhost:3000 node scripts/seo-check.mjs
 * Default: https://meshtomicron.org
 */

const SITE_URL = (process.env.SITE_URL || "https://meshtomicron.org").replace(
  /\/+$/,
  "",
);

const HTML_PATHS = [
  "/",
  "/mesh-to-micron",
  "/micron-to-mesh",
  "/mesh-to-micron-chart",
  "/mesh-size-to-micron",
  "/sieve-standards",
  "/printable-mesh-to-micron-chart",
  "/mesh-to-mm",
  "/particle-size-converter",
  "/micron-to-mm",
  "/mm-to-micron",
  "/micron-to-inch",
  "/inch-to-micron",
  "/sieve-size-chart",
  "/astm-sieve-size-chart",
  "/iso-sieve-size-chart",
  "/tyler-mesh-size-chart",
  "/100-mesh-to-micron",
  "/200-mesh-to-micron",
  "/50-mesh-to-micron",
  "/325-mesh-to-micron",
  "/90-mesh-to-micron",
];

let hadCriticalError = false;

function ok(msg) {
  console.log(`✅ ${msg}`);
}

function warn(msg) {
  console.log(`⚠️ ${msg}`);
}

function fail(msg) {
  console.log(`❌ ${msg}`);
  hadCriticalError = true;
}

async function fetchText(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "meshtomicron-seo-check/1.0" },
  });
  const text = await res.text();
  return { res, text };
}

function assertHtmlChecks(html, path) {
  if (!html.includes('rel="canonical"')) {
    fail(`${path}: missing canonical link`);
  }
  if (html.includes('rel="canonical"') && html.includes("localhost")) {
    fail(`${path}: canonical contains localhost`);
  }

  const hasHreflang =
    html.toLowerCase().includes("hreflang") ||
    html.includes('rel="alternate"');
  if (!hasHreflang) {
    fail(`${path}: missing hreflang / alternate hints`);
  }

  if (!html.includes("x-default")) {
    fail(`${path}: missing x-default alternate`);
  }

  if (!html.includes('type="application/ld+json"')) {
    warn(`${path}: no JSON-LD script found`);
  }

  if (!/<title[^>]*>[^<]+<\/title>/i.test(html)) {
    fail(`${path}: missing <title>`);
  }

  if (!/name=["']description["']/i.test(html)) {
    fail(`${path}: missing meta description`);
  }
}

function assertHtmlChecksBasic(html, path) {
  if (!/<title[^>]*>[^<]+<\/title>/i.test(html)) {
    fail(`${path}: missing <title>`);
  }
  if (!/name=["']description["']/i.test(html)) {
    fail(`${path}: missing meta description`);
  }
}

async function checkHtmlPages() {
  const isLocal =
    SITE_URL.includes("localhost") || SITE_URL.includes("127.0.0.1");

  console.log(`\n📄 HTML checks (${SITE_URL})\n`);

  for (const path of HTML_PATHS) {
    const url = `${SITE_URL}${path}`;
    try {
      const { res, text } = await fetchText(url);
      if (res.status !== 200) {
        fail(`${path}: HTTP ${res.status}`);
        continue;
      }
      ok(`${path}: HTTP 200`);

      if (isLocal) {
        assertHtmlChecksBasic(text, path);
        warn(`${path}: canonical/hreflang skipped for local SITE_URL`);
      } else {
        assertHtmlChecks(text, path);
      }
    } catch (e) {
      fail(`${path}: fetch failed — ${/** @type {Error} */ (e).message}`);
    }
  }
}

async function checkSitemap() {
  console.log(`\n🗺️  sitemap.xml\n`);
  const url = `${SITE_URL}/sitemap.xml`;
  try {
    const { res, text } = await fetchText(url);
    if (res.status !== 200) {
      fail(`sitemap.xml: HTTP ${res.status}`);
      return;
    }
    ok("sitemap.xml: HTTP 200");
    const checks = [
      ["/mesh-to-micron", "mesh-to-micron"],
      ["/sieve-standards", "sieve-standards"],
      ["/printable-mesh-to-micron-chart", "printable chart"],
      ["/particle-size-converter", "particle hub"],
      ["/hi-in/mesh-to-micron", "hi-in mesh converter"],
    ];
    for (const [needle, label] of checks) {
      if (!text.includes(needle)) {
        fail(`sitemap.xml: missing ${label} (${needle})`);
      } else {
        ok(`sitemap.xml: contains ${needle}`);
      }
    }
  } catch (e) {
    fail(`sitemap.xml: ${/** @type {Error} */ (e).message}`);
  }
}

async function checkRobots() {
  console.log(`\n🤖 robots.txt\n`);
  const url = `${SITE_URL}/robots.txt`;
  try {
    const { res, text } = await fetchText(url);
    if (res.status !== 200) {
      fail(`robots.txt: HTTP ${res.status}`);
      return;
    }
    ok("robots.txt: HTTP 200");
    if (!/sitemap/i.test(text)) {
      fail("robots.txt: missing Sitemap directive");
    } else {
      ok("robots.txt: references sitemap");
    }
    const hostile =
      /User-agent\s*:\s*\*\s*\r?\n\s*Disallow\s*:\s*\/\s*$/im.test(text);
    if (hostile) {
      warn("robots.txt: User-agent * with Disallow / — verify site-wide block");
    }
  } catch (e) {
    fail(`robots.txt: ${/** @type {Error} */ (e).message}`);
  }
}

async function main() {
  console.log(`MeshToMicron SEO check → ${SITE_URL}`);
  await checkHtmlPages();
  await checkSitemap();
  await checkRobots();
  console.log("");
  if (hadCriticalError) {
    console.log("❌ SEO check finished with errors.\n");
    process.exit(1);
  }
  console.log("✅ SEO check finished without critical errors.\n");
}

main();
