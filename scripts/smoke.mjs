import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

const playwrightModule = process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href
  : new URL("../.tmp/pw/node_modules/playwright-core/index.mjs", import.meta.url).href;
const { chromium } = await import(playwrightModule);

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4173/rick-ren-hub";
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SHOTS = "screenshots";
const errors = [];
const checks = [];

function check(condition, label) {
  checks.push({ label, ok: Boolean(condition) });
  if (!condition) throw new Error(`Check failed: ${label}`);
}

async function overflow(page) {
  return page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
}

async function visibleLinks(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("a[href]")]
      .filter((anchor) => {
        const rect = anchor.getBoundingClientRect();
        const style = getComputedStyle(anchor);
        return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
      })
      .map((anchor) => ({
        href: anchor.getAttribute("href"),
        text: anchor.textContent?.replace(/\s+/g, " ").trim() ?? "",
        external: anchor.target === "_blank",
      })),
  );
}

async function open(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("load");
  await page.waitForTimeout(700);
}

async function revealAll(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let top = 0; top < height; top += 600) {
    await page.evaluate((y) => window.scrollTo(0, y), top);
    await page.waitForTimeout(70);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

await fs.mkdir(SHOTS, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  colorScheme: "dark",
  reducedMotion: "no-preference",
});
const page = await context.newPage();
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400) errors.push(`http ${response.status()}: ${response.url()}`);
});

try {
  await open(page, "/");
  await page.evaluate(() => document.fonts.ready);
  check((await page.title()) === "Rick Ren", "home title is Rick Ren");
  check((await page.locator("h1").first().innerText()).includes("Rick Ren"), "hero heading is Rick Ren");
  check((await page.locator(".hero-sub").innerText()) === "ask not How, but Why", "hero tagline is ask not How, but Why");
  check((await page.locator("#index").count()) === 1, "the direct-link map is on the home page");
  check((await page.locator("#atlas").count()) === 1, "the Atlas is on the home page");
  check((await page.locator("#riemann-surface").count()) === 1, "the Riemann surface is on the home page");

  const links = await visibleLinks(page);
  check(links.length <= 15, "home page exposes at most fifteen visible links");
  check(links.length === 13, "home page exposes thirteen links: twelve map entries plus the hero About preview");
  check(new Set(links.map((link) => link.href)).size === 12, "the map keeps twelve unique destinations");
  const groups = await page.evaluate(() =>
    [...document.querySelectorAll(".hub-group")].map((group) => ({
      title: group.querySelector("h3")?.textContent ?? "",
      count: group.querySelectorAll("a[href]").length,
    })),
  );
  check(JSON.stringify(groups.map((group) => group.count)) === "[4,4,1,3]", "map groups expose 4 / 4 / 1 / 3 direct links");
  check((await page.locator("header a[href]").count()) === 0, "home header adds no links");
  check((await page.locator("footer a[href]").count()) === 0, "home footer adds no links");
  const heroAbout = page.locator(".hero-about-preview");
  check((await heroAbout.count()) === 1, "hero shows a visible About preview");
  check((await heroAbout.getAttribute("href"))?.endsWith("/about/"), "hero About preview opens the full About page");
  check((await heroAbout.innerText()).toLowerCase().includes("tensor rank"), "hero About preview carries real About content");
  check((await page.locator(".hero a[href]").count()) === 1, "hero adds only the About preview link");
  check(links.every((link) => link.href && link.href !== "/" && link.href !== "#"), "every map link is a real destination");
  check(links.some((link) => link.href === "https://rickren23.github.io/Rick-s-Math-Note/"), "the math notebook is one direct link");
  check(links.some((link) => link.href?.includes("/mat357/egoroff")), "Egoroff's theorem is in the math map");
  check(links.some((link) => link.href?.includes("/mat158/from-the-real-line-to-normed-spaces")), "the normed spaces note is in the math map");
  check(links.some((link) => link.href?.includes("/mat158/gl_qr_diffeomorphism")), "the GL(n) note is in the math map");
  check(
    !links.some((link) => /little-o-and-strict-asymptotic-order|exploring-the-definition-of-compactness|midterm-1-revision/.test(link.href ?? "")),
    "retired notebook excerpts are no longer linked from the home map",
  );
  check(links.filter((link) => link.href?.includes("/writing/")).length === 4, "all four essays sit in the map");
  check(links.some((link) => link.href?.endsWith("/gallery/")), "the gallery is one direct link");
  check(links.some((link) => link.href === "https://github.com/rickren23"), "GitHub is one direct link");
  check(links.some((link) => link.href?.endsWith("/about/")), "about is one direct link");
  check(links.some((link) => link.href?.endsWith("/contact/")), "contact is one direct link");
  check(links.filter((link) => link.external).every((link) => link.href?.startsWith("http")), "external map links stay external");
  check((await overflow(page)) <= 1, "desktop home has no horizontal overflow");
  await page.screenshot({ path: `${SHOTS}/hub-home-1440.png`, fullPage: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SHOTS}/hub-hero-1440.png`, fullPage: false });

  await page.locator("#index").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SHOTS}/hub-index-1440.png`, fullPage: false });

  await page.getByRole("button", { name: "Change color theme" }).click();
  await page.getByRole("menuitemradio", { name: "Day" }).click();
  check((await page.evaluate(() => document.documentElement.dataset.theme)) === "day", "day theme applies");
  await page.waitForTimeout(700);
  await page.evaluate(() => localStorage.setItem("rr-theme", "night"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(700);

  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("dialog", { name: "Search this site" }).waitFor();
  await page.getByRole("textbox", { name: "Search" }).fill("Atlas");
  await page.waitForTimeout(250);
  check((await page.locator('.search-result[href*="/#atlas"]').count()) > 0, "search finds the Atlas on the home page");
  await page.getByRole("textbox", { name: "Search" }).fill("Egoroff");
  await page.waitForTimeout(250);
  check((await page.locator('.search-result[href*="/notes/#note-egoroff"]').count()) > 0, "search finds the curated Egoroff excerpt");
  await page.keyboard.press("Escape");
  check((await page.locator("dialog.search-dialog").count()) === 0, "search closes with Escape");

  await open(page, "/notes/");
  const noteTitles = await page.locator(".notebook-preview h3").allInnerTexts();
  check(noteTitles.length === 3, "notes page shows three curated excerpts");
  check(
    JSON.stringify(noteTitles) ===
      JSON.stringify(["Egoroff's Theorem", "From the Real Line to Normed Spaces", "The Diffeomorphism Decomposition of GL(n)"]),
    "notes page shows the new mathematics, logic, and geometry selections",
  );
  const notesText = await page.locator("body").innerText();
  check(
    !/Does Big-O without Theta imply little-o\?|Midterm 1 revision|Exploring the definition of Compactness/.test(notesText),
    "notes page no longer shows the retired excerpts",
  );
  check((await page.locator(".notebook-source").evaluateAll((links) => links.every((link) => link.href.startsWith("https://rickren23.github.io/Rick-s-Math-Note/")))), "every curated excerpt links back to the notebook");
  const firstNote = page.locator(".notebook-preview").first();
  await firstNote.getByRole("button", { name: "Expand", exact: true }).click();
  await page.locator(".notebook-dialog[open]").waitFor();
  check((await page.locator(".notebook-dialog[open] h2").innerText()) === "Egoroff's Theorem", "expanded note reader shows the selected excerpt");
  await page.keyboard.press("Escape");
  check((await page.locator(".notebook-dialog[open]").count()) === 0, "expanded note reader closes with Escape");

  await open(page, "/");
  const riemann = page.locator("#riemann-surface");
  await riemann.scrollIntoViewIfNeeded();
  await riemann.locator(".rsp-scene.is-ready").waitFor({ timeout: 60000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOTS}/hub-riemann-surface-1440.png`, fullPage: false });
  await riemann.getByRole("button", { name: "Pause surface rotation" }).click();
  check((await riemann.getByRole("button", { name: "Play surface rotation" }).count()) === 1, "Riemann surface pauses");
  await riemann.getByRole("button", { name: "Reset surface view" }).click();
  await riemann.getByRole("button", { name: "Play surface rotation" }).click();
  check((await riemann.getByRole("button", { name: "Pause surface rotation" }).count()) === 1, "Riemann surface resumes");

  const atlas = page.locator("#atlas");
  await atlas.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  check((await atlas.locator(".atlas-stage").count()) === 4, "home Atlas has four WebGL stages");
  await atlas.locator('.atlas-stage[data-ready="true"]').first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOTS}/hub-atlas-hopf-1440.png`, fullPage: false });
  await page.locator("#calabi-yau").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${SHOTS}/hub-atlas-calabi-yau-1440.png`, fullPage: false });

  await open(page, "/gallery/");
  check((await page.locator(".math-visual").count()) === 6, "gallery still contains six works");
  check(
    await page.locator(".math-visual img").evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)),
    "gallery assets load",
  );
  await page.getByRole("button", { name: /Open visual/ }).first().click();
  await page.locator("dialog.lightbox[open]").waitFor();
  await page.screenshot({ path: `${SHOTS}/hub-gallery-lightbox-1440.png`, fullPage: false });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);

  await open(page, "/writing/a-small-map-of-the-shape-of-space/");
  check((await page.locator(".prose h2").count()) > 0, "article prose renders headings");
  check((await page.locator(".prose img").count()) === 3, "topology figures render");
  check((await page.locator('.related-note a[href*="gl_qr_diffeomorphism"]').count()) === 1, "topology essay points to the GL(n) note instead of a retired excerpt");

  await open(page, "/about/");
  const aboutText = (await page.locator("body").innerText()).toLowerCase();
  check(
    aboutText.includes("tensor rank of multi-form w tensors") &&
      aboutText.includes("in preparation") &&
      aboutText.includes("awaiting"),
    "About lists current research, papers in preparation, and the awaiting DRP",
  );
  check(
    aboutText.includes("university of toronto") &&
      aboutText.includes("beijing national day school") &&
      aboutText.includes("math aa hl"),
    "About lists education and IBDP coursework",
  );
  check(
    aboutText.includes("teichmüller theory") &&
      aboutText.includes("rkhs") &&
      aboutText.includes("actor–critic"),
    "About lists broader interests",
  );
  check((await overflow(page)) <= 1, "desktop About has no horizontal overflow");
  await revealAll(page);
  await page.screenshot({ path: `${SHOTS}/hub-about-1440.png`, fullPage: true });
  await open(page, "/contact/");
  check((await page.locator('a[href^="mailto:"], form').count()) === 0, "contact page has no email or mail form");

  await open(page, "/atlas/");
  await page.waitForURL(/\/rick-ren-hub\/#atlas$/, { timeout: 15000 });
  check((await page.locator("#atlas").count()) === 1, "old /atlas/ bookmark still reaches the home Atlas");

  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const mobileLinks = await visibleLinks(page);
  check(mobileLinks.length === 13, "mobile home keeps the map and the hero About preview");
  check((await page.locator("header button", { hasText: "Open menu" }).count()) === 0, "mobile home has no nested menu to open");
  check((await overflow(page)) <= 1, "mobile home has no horizontal overflow");
  await page.screenshot({ path: `${SHOTS}/hub-home-390.png`, fullPage: true });
  await page.locator("#index").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SHOTS}/hub-index-390.png`, fullPage: false });

  for (const width of [768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/notes/", "/gallery/", "/about/", "/contact/"]) {
      await open(page, route);
      check((await overflow(page)) <= 1, `${route} has no horizontal overflow at ${width}px`);
    }
  }

  const reduced = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const reducedPage = await reduced.newPage();
  reducedPage.on("pageerror", (error) => errors.push(`reduced-motion pageerror: ${error.message}`));
  await reducedPage.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await reducedPage.waitForLoadState("load");
  await reducedPage.waitForTimeout(500);
  check((await overflow(reducedPage)) <= 1, "reduced-motion home has no horizontal overflow");
  await reduced.close();

  const report = { base: BASE, checks, errors, generatedAt: new Date().toISOString() };
  await fs.writeFile(`${SHOTS}/report.json`, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(JSON.stringify(report, null, 2));
  if (errors.length) process.exitCode = 1;
} finally {
  await browser.close();
}
