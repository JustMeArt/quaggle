// WCAG contrast checker for finder output. No dependencies.
//   node design/contrast.mjs design/candidates/finder-run2.md   check every ```css block in a file
//   node design/contrast.mjs '#878787' '#eeeeee'                 check one pair
import { readFileSync } from "node:fs";

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v);

// [text token, surface token, minimum]. 4.5 = text (WCAG AA), 3 = borders and UI parts.
const PAIRS = [
  ["foreground", "background", 4.5],
  ["card-foreground", "card", 4.5],
  ["popover-foreground", "popover", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["destructive", "background", 4.5],
  ["success", "background", 4.5],
  ["blueprint-foreground", "blueprint", 4.5],
  ["sidebar-foreground", "sidebar", 4.5],
  ["sidebar-primary-foreground", "sidebar-primary", 4.5],
  ["sidebar-accent-foreground", "sidebar-accent", 4.5],
  ["border", "background", 3],
  ["input", "background", 3],
  ["ring", "background", 3],
];

const vars = (block) =>
  Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

function check(label, t) {
  let fails = 0;
  console.log(`\n${label}`);
  for (const [fg, bg, min] of PAIRS) {
    if (!(fg in t) || !(bg in t)) continue;
    if (!isHex(t[fg]) || !isHex(t[bg])) {
      console.log(`  ?    ${fg} on ${bg}: not hex (${t[fg]}, ${t[bg]})`);
      continue;
    }
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) fails++;
    console.log(`  ${ok ? "pass" : "FAIL"} ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} ${t[fg]} on ${bg} ${t[bg]}`);
  }
  // 1-bit rule: every colour must be a grey (r = g = b), except the blueprint surface
  for (const [k, v] of Object.entries(t)) {
    if (!isHex(v) || k === "blueprint") continue;
    const [r, g, b] = [1, 3, 5].map((i) => v.slice(i, i + 2).toLowerCase());
    if (!(r === g && g === b)) console.log(`  HUE  --${k}: ${v} is not a grey`);
  }
  console.log(`  ${fails} contrast failures`);
}

const [a, b] = process.argv.slice(2);
if (isHex(a ?? "") && isHex(b ?? "")) {
  console.log(`${ratio(a, b).toFixed(2)}:1`);
} else if (a) {
  const blocks = [...readFileSync(a, "utf8").matchAll(/```css\n([\s\S]*?)```/g)].map((m) => m[1]);
  blocks.forEach((css, i) => {
    const light = vars(css.match(/:root\s*\{([\s\S]*?)\}/)?.[1] ?? "");
    const dark = { ...light, ...vars(css.match(/\.dark\s*\{([\s\S]*?)\}/)?.[1] ?? "") };
    const name = String.fromCharCode(65 + i);
    check(`Candidate ${name} light`, light);
    check(`Candidate ${name} dark`, dark);
  });
} else {
  console.log("usage: node design/contrast.mjs <file.md> | <#hex> <#hex>");
}
