import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { below, boldTerm, terms } from "./glossary";

// a link to a missing lesson, or a lesson that never mentions the term, means the glossary drifted
test.each(terms)("$term → $lesson", ({ term, lesson }) => {
  const file = `content/${lesson}.mdx`;
  expect(existsSync(file), `${file} missing`).toBe(true);
  // drop the last letter so "Matrix" matches "matrices" and "Collapse" matches "collapsing"
  expect(readFileSync(file, "utf8").toLowerCase()).toContain(term.toLowerCase().slice(0, -1));
});

test("no term twice", () => {
  expect(new Set(terms.map((t) => t.term.toLowerCase())).size).toBe(terms.length);
});

test("bold phrases map to their term", () => {
  expect(boldTerm("amplitudes")).toBe("amplitude");
  expect(boldTerm("matrices")).toBe("matrix");
  expect(boldTerm("collapsing")).toBe("collapse");
  expect(boldTerm("bits")).toBe("bit");
  expect(boldTerm("binary")).toBeUndefined();
  expect(boldTerm("What this hides:")).toBeUndefined();
});

test("every term a term builds on exists", () => {
  const names = new Set(terms.map((t) => t.term));
  for (const t of terms) for (const n of t.needs ?? []) expect(names.has(n), `${t.term} needs ${n}`).toBe(true);
});

test("below: the way down to the basics, without the direct needs", () => {
  expect(below("Bit")).toEqual([]);
  expect(below("Quantum gate")).toEqual(["Bit", "Probability", "Square", "Qubit"]);
});
