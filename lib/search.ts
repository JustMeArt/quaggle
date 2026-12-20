import { readFileSync } from "node:fs";
import path from "node:path";
import { courseName, courses, titles } from "../content/courses";
import { articles } from "./articles";
import { termKey, terms } from "./glossary";
import { levels } from "./resources";

export type Hit = { kind: string; title: string; href: string; text: string };

// lesson MDX as plain words: drop export lines, <Tags />, markdown marks
const plain = (mdx: string) =>
  mdx
    .replace(/^export .*$/gm, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*`_>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// everything searchable, built once when the module loads (server only: reads content/)
const index: Hit[] = [
  ...Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((p) => ({
      kind: `${courseName(course)} · Lesson ${p}`,
      title: titles[course][p],
      href: `/courses/${course}/${p}`,
      text: plain(readFileSync(path.join(process.cwd(), "content", course, `${p}.mdx`), "utf8")),
    })),
  ),
  ...terms.map(({ term, def }) => ({ kind: "Glossary", title: term, href: `/glossary#${termKey(term)}`, text: def })),
  ...articles.map(({ slug, title, about }) => ({ kind: "Article", title, href: `/articles/${slug}`, text: about })),
  ...levels.flatMap((l) => l.links.map(({ kind, href, label, note }) => ({ kind: `Resource · ${kind}`, title: label, href, text: note }))),
  { kind: "Page", title: "Playground", href: "/playground", text: "Bloch sphere and circuit to play with." },
];

// every word of the query must appear; title matches first. Text is cut to the part around the first word.
export function search(q: string): Hit[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .filter((h) => words.every((w) => `${h.title} ${h.text}`.toLowerCase().includes(w)))
    .map((h) => ({ h, inTitle: words.some((w) => h.title.toLowerCase().includes(w)) }))
    .sort((a, b) => Number(b.inTitle) - Number(a.inTitle))
    .map(({ h }) => {
      const i = h.text.toLowerCase().indexOf(words[0]);
      if (h.text.length <= 160 || i < 0) return { ...h, text: h.text.slice(0, 160) };
      const start = Math.max(0, i - 60);
      return { ...h, text: `${start ? "…" : ""}${h.text.slice(start, start + 160)}…` };
    });
}
