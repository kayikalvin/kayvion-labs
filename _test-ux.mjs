import puppeteer from "puppeteer";

const base = "http://localhost:4173";
const browser = await puppeteer.launch({ headless: false, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });

await page.goto(`${base}/`, { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 1500));
await page.evaluate(() => document.querySelector("button[aria-expanded]").click());
await new Promise((r) => setTimeout(r, 500));
await page.evaluate(() => {
  const links = [...document.querySelectorAll("button")].filter((b) => b.textContent.trim() === "Projects");
  links[links.length - 1].click();
});
await new Promise((r) => setTimeout(r, 1200));

const zombie = await page.evaluate(() => {
  const els = [...document.querySelectorAll("div")].filter((d) => (d.style.clipPath || "").includes("inset"));
  return els.map((d) => {
    const cs = getComputedStyle(d);
    return {
      clip: d.style.clipPath,
      pos: cs.position,
      z: cs.zIndex,
      bg: cs.backgroundColor,
      text: d.textContent.trim().slice(0, 60).replace(/\n/g, " "),
      inline: d.getAttribute("style") ? d.getAttribute("style").slice(0, 120) : "",
      isFramer: !!(d.getAttribute("data-framer") !== null || Object.keys(d).some((k) => k.startsWith("__react"))),
      tag: d.tagName,
    };
  });
});
console.log("zombie overlays:", JSON.stringify(zombie, null, 2));
console.log("pathname:", await page.evaluate(() => location.pathname));

// Is it intercepting? check elementFromPoint and pointer events
const pt = await page.evaluate(() => {
  const el = document.elementFromPoint(180, 400);
  return { tag: el ? el.tagName : null, text: el ? el.textContent.trim().slice(0, 20) : null };
});
console.log("elementFromPoint(180,400):", JSON.stringify(pt));

await browser.close();
console.log("DONE");
