import { chromium } from "playwright";

const chrome =
  "/opt/pw-browsers/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell";
const browser = await chromium.launch({
  executablePath: chrome,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const box = await page.evaluate(() => {
  const r = (el) => {
    const b = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      x: Math.round(b.x * 10) / 10,
      y: Math.round(b.y * 10) / 10,
      w: Math.round(b.width * 10) / 10,
      h: Math.round(b.height * 10) / 10,
      font: cs.fontFamily,
      size: cs.fontSize,
    };
  };
  return {
    word: r(document.querySelector(".word")),
    tag: r(document.querySelector(".tag")),
    mark: r(document.querySelector(".mark")),
  };
});
console.log(JSON.stringify(box, null, 2));
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });

const icons = await browser.newPage({
  viewport: { width: 120, height: 32 },
  deviceScaleFactor: 1,
});
await icons.goto("file:///workspace/.grok/favicon-variants.html", { waitUntil: "load" });
await icons.screenshot({ path: "/workspace/.grok/favicon-variants.png", type: "png" });

await browser.close();
