import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Every folder in content/ is a course, every N.mdx in it a lesson, in number order.
// Runs on the server only (fs), when this module loads.
const dir = path.join(process.cwd(), "content");

export const courses: Record<string, string[]> = Object.fromEntries(
  readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => [
      d.name,
      readdirSync(path.join(dir, d.name))
        .filter((f) => f.endsWith(".mdx"))
        .map((f) => f.slice(0, -4))
        .sort((a, b) => Number(a) - Number(b)),
    ]),
);

// lesson title = its first "# " line
export const titles: Record<string, Record<string, string>> = Object.fromEntries(
  Object.entries(courses).map(([course, pages]) => [
    course,
    Object.fromEntries(
      pages.map((p) => [p, readFileSync(path.join(dir, course, `${p}.mdx`), "utf8").match(/^# (.+)$/m)?.[1] ?? `Lesson ${p}`]),
    ),
  ]),
);

// "quantum-algorithms" → "Quantum algorithms"
export const courseName = (course: string) => course[0].toUpperCase() + course.slice(1).replaceAll("-", " ");
