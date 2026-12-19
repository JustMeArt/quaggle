// Renders every candidate in a finder/filter output file onto design/judge-page.html
// and screenshots it in light and dark with headless Chromium.
//   node design/render.mjs design/candidates/finder-run2.md
// Writes design/candidates/renders/<file>-<A|B|C>-<light|dark>.png and prints the paths.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { basename, resolve } from "node:path";

const file = process.argv[2];
if (!file) throw new Error("usage: node design/render.mjs <candidates.md>");

const template = readFileSync("design/judge-page.html", "utf8");
const outDir = "design/candidates/renders";
mkdirSync(outDir, { recursive: true });

// fixed bit pattern so every render shows the same strip
const bits = Array.from({ length: 500 }, (_, i) => ((i * 7919) % 13) % 2)
  .map((b) => `<span${b ? ' class="on"' : ""}>${b}</span>`).join("");

const blocks = [...readFileSync(file, "utf8").matchAll(/```css\n([\s\S]*?)```/g)].map((m) => m[1]);
const run = basename(file, ".md");

blocks.forEach((css, i) => {
  const name = String.fromCharCode(65 + i);
  for (const mode of ["light", "dark"]) {
    const html = template
      .replace("/*TOKENS*/", css)
      .replace("/*MODE*/", mode === "dark" ? "dark" : "")
      .replace("/*NAME*/", `${run} · ${name} · ${mode}`)
      .replace("/*BITS*/", bits);
    const htmlPath = resolve(outDir, `${run}-${name}-${mode}.html`);
    const pngPath = resolve(outDir, `${run}-${name}-${mode}.png`);
    writeFileSync(htmlPath, html);
    execFileSync("chromium", [
      "--headless", "--disable-gpu", "--hide-scrollbars",
      "--window-size=1100,1500", "--virtual-time-budget=4000",
      `--screenshot=${pngPath}`, `file://${htmlPath}`,
    ], { stdio: "ignore" });
    console.log(pngPath);
  }
});
