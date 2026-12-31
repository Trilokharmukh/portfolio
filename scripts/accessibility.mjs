import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { build } from "esbuild";
import { chromium } from "playwright";

const url = process.env.AUDIT_URL || "http://127.0.0.1:4273/";
const dir = process.env.REPORT_DIR || "reports";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage({ reducedMotion: "reduce" });
page.setDefaultTimeout(5000);
const key = (k) => page.keyboard.press(k);
const assertFocus = async (selector) =>
  page.waitForSelector(selector + ":focus", { state: "attached" });
const open = async (width, height) => {
  await page.setViewportSize({ width, height });
  await page.goto(url, { waitUntil: "networkidle" });
};
try {
  await open(1280, 800);
  await key("Tab");
  await assertFocus(".skip");
  await key("Enter");
  await assertFocus("main");
  await key("Tab");
  await assertFocus(".intro a");
  const bundle = await build({
    entryPoints: ["@guidepup/virtual-screen-reader"],
    bundle: true,
    write: false,
    globalName: "Guidepup",
    platform: "browser",
  });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const phrases = await page.evaluate(async () => {
    const { virtual } = window.Guidepup;
    await virtual.start({ container: document.body });
    try {
      for (let i = 0; i < 600; i++) {
        if ((await virtual.lastSpokenPhrase()) === "end of document")
          return await virtual.spokenPhraseLog();
        await virtual.next();
      }
      throw new Error("Could not reach the end of the document");
    } finally {
      await virtual.stop();
    }
  });
  await writeFile(join(dir, "screen-reader.txt"), phrases.join("\n"));
  for (const name of [
    "Skip to main content",
    "Trilok Harmukh",
    "Work experience",
    "Zilo Web",
    "Technical skills",
    "View source for Memory Game",
    "Get in touch",
  ])
    assert(
      phrases.some((p) => p.includes(name)),
      name,
    );
  console.log("Virtual reader passed", phrases.length, "announcements");
  for (const [width, height] of [
    [1280, 800],
    [640, 400],
    [390, 844],
    [320, 200],
  ]) {
    await open(width, height);
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
    if (width <= 820) {
      const menu = page.getByRole("button", { name: "Navigation menu" });
      await menu.focus();
      await key("Enter");
      await assertFocus("nav a:first-child");
      await key("Shift+Tab");
      await assertFocus("button");
      await key("Tab");
      await key("Escape");
      await assertFocus("button");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await key("Space");
      await assertFocus("nav a:first-child");
      await key("Tab");
      await key("Enter");
      await assertFocus("#projects");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await menu.focus();
      await key("Enter");
      await assertFocus("nav a:first-child");
      for (let i = 0; i < 4; i++) await key("Tab");
      await assertFocus(".bar a.dark");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
    }
    for (const item of await page.locator("summary").all()) {
      await item.focus();
      await key("Enter");
    }
    assert.equal(await page.locator("details[open]").count(), 2);
    const problems = await page.evaluate(() => {
      const issues = [];
      for (const node of document.querySelectorAll("a,button,summary")) {
        const { width, height } = node.getBoundingClientRect();
        if (!width || node.matches(".skip,.intro a")) continue;
        if (width < 44 || height < 44)
          issues.push([node.outerHTML.slice(0, 75), width, height]);
      }
      if (document.documentElement.scrollWidth > innerWidth)
        issues.push("overflow");
      return issues;
    });
    assert.deepEqual(problems, []);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(dir, `layout-${width}.png`) });
    console.log(width, "keyboard, targets and reflow passed");
  }
  // Check the darkest stop of the hero gradient. Axe can't measure gradients.
  const colors = await page.evaluate(() =>
    ["--ink", "--copy", "--purple"].map((name) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
    ),
  );
  const lum = (hex) =>
    hex
      .match(/../g)
      .map((p) => parseInt(p, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  for (const fg of colors) {
    const ratio = (lum("eae5ff") + 0.05) / (lum(fg.slice(1)) + 0.05);
    console.log(fg, "on darkest hero stop", ratio.toFixed(2));
    assert(ratio >= 4.5);
  }
} finally {
  await browser.close();
}
