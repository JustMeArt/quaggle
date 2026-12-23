import { readFileSync } from "node:fs";
import path from "node:path";
import { courseName, courses, courseTile, titles } from "../content/courses";
import { articles } from "./articles";
import { termId, terms } from "./glossary";
import { levels } from "./resources";

export const groups = ["Lessons", "Glossary", "Articles", "Resources", "Pages"] as const;

// where: "Intro, lesson 4". badge: a lesson's number, a term's first letter, or an icon's name (`icons` in lib/resources.ts)
export type Hit = { group: (typeof groups)[number]; where: string; badge: string; tile: string; title: string; href: string; text: string };

// lesson MDX as plain words: drop comments, export lines, the title, <Tags />, table lines and markdown marks.
// Other | stay: they're kets like |0⟩
const plain = (mdx: string) =>
  mdx
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^export .*$/gm, "")
    .replace(/^# .+$/m, "")
    .replace(/^\|[ :-].*\|$/gm, (row) => row.replace(/ \| |^\||\|$|-{3,}/g, " "))
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const kindTile = { watch: "var(--mint)", read: "var(--pale)", do: "var(--coral)" };

// everything searchable, built once when the module loads (server only: reads content/)
const index: Hit[] = [
  ...Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((p, i): Hit => ({
      group: "Lessons",
      where: `${courseName(course)}, lesson ${i + 1}`,
      badge: String(i + 1),
      tile: courseTile(course),
      title: titles[course][p],
      href: `/courses/${course}/${p}`,
      text: plain(readFileSync(path.join(process.cwd(), "content", course, `${p}.mdx`), "utf8")),
    })),
  ),
  ...terms.map(({ term, def }): Hit => ({ group: "Glossary", where: "Glossary", badge: term.match(/[a-z0-9]/i)?.[0] ?? "|", tile: "var(--mint)", title: term, href: `/glossary#${termId(term)}`, text: def })),
  ...articles.map(({ slug, title, about }): Hit => ({ group: "Articles", where: "Article", badge: "read", tile: "var(--pale)", title, href: `/articles/${slug}`, text: about })),
  ...levels.flatMap((l) => l.links.map(({ kind, href, label, note }): Hit => ({ group: "Resources", where: `Resource to ${kind}`, badge: kind, tile: kindTile[kind], title: label, href, text: note }))),
  { group: "Pages", where: "Page", badge: "do", tile: "var(--coral)", title: "Playground", href: "/playground", text: "Bloch sphere and circuit to play with." },
];

// Every word of the query must appear. A glossary term with exactly this name comes first, then any title that is
// exactly it, then titles that mention it. Text is cut to the part around the query,
// or around its first word. Lessons open at that place (`#find=`, <FindWord>).
export function search(q: string): Hit[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .filter((h) => words.every((w) => `${h.title} ${h.text}`.toLowerCase().includes(w)))
    .map((h) => {
      const title = h.title.toLowerCase();
      return { h, rank: title === words.join(" ") ? (h.group === "Glossary" ? 3 : 2) : Number(words.some((w) => title.includes(w))) };
    })
    .sort((a, b) => b.rank - a.rank)
    .map(({ h }) => {
      const text = h.text.toLowerCase();
      const whole = text.indexOf(words.join(" "));
      const i = whole >= 0 ? whole : text.indexOf(words[0]); // -1 (only in the title) also starts at the beginning
      const href = h.group === "Lessons" ? `${h.href}#find=${encodeURIComponent(words.join(" "))}` : h.href;
      if (h.text.length <= 160) return { ...h, href };
      // start at a whole word, and end after one
      const start = i > 60 ? h.text.indexOf(" ", i - 60) + 1 : 0;
      return { ...h, href, text: `${start ? "…" : ""}${h.text.slice(start, start + 160).replace(/\s\S*$/, "")}…` };
    });
}
