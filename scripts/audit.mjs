// Run against a local production build. Keep generated reports outside public/.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";

const url = process.env.AUDIT_URL || "http://127.0.0.1:4273/";
const output = process.env.REPORT_DIR || "reports";
await mkdir(output, { recursive: true });
const save = (file, data) => writeFile(join(output, file), data);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  for (const [label, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
    ["narrow", 320, 200],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    const audit = async (state) => {
      const result = await new AxeBuilder({ page }).analyze();
      await save(`axe-${label}-${state}.json`, JSON.stringify(result, null, 2));
      console.log(
        "Axe",
        label,
        state,
        result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        "manual checks",
        result.incomplete.map((v) => v.id),
      );
      if (result.violations.length) process.exitCode = 1;
    };
    await audit("initial");
    for (const summary of await page.locator("summary").all())
      await summary.click();
    if (width <= 820) await page.getByRole("button", { name: /menu/i }).click();
    await audit("expanded");
    await context.close();
  }
} finally {
  await browser.close();
}

const chrome = await launch({
  chromePath: process.env.CHROME_PATH || chromium.executablePath(),
  chromeFlags: ["--headless", "--disable-dev-shm-usage"],
});
try {
  for (const [label, config] of [
    ["mobile", undefined],
    ["desktop", desktop],
  ]) {
    const { lhr, report } = await lighthouse(
      url,
      {
        port: chrome.port,
        onlyCategories: ["accessibility"],
        output: "html",
        logLevel: "error",
      },
      config,
    );
    await save(`lighthouse-${label}.html`, report);
    await save(`lighthouse-${label}.json`, JSON.stringify(lhr, null, 2));
    if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);
    const score = lhr.categories.accessibility.score;
    console.log(
      "Lighthouse",
      label,
      score * 100,
      Object.values(lhr.audits)
        .filter((a) => a.score === 0)
        .map((a) => a.id),
    );
    if (score !== 1) process.exitCode = 1;
  }
} finally {
  await chrome.kill();
}
