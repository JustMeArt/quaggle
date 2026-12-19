import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { terms } from "./glossary";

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
