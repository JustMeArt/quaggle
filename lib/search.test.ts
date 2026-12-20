import { expect, test } from "vitest";
import { search } from "./search";

test("finds lessons, glossary terms and resources; title hits first", () => {
  const hits = search("bloch sphere");
  expect(hits[0].title.toLowerCase()).toContain("bloch");
  expect(hits.some((h) => h.kind === "Glossary")).toBe(true);
  expect(hits.some((h) => h.href.startsWith("/courses/"))).toBe(true);
  expect(search("qiskit").some((h) => h.kind.startsWith("Resource"))).toBe(true);
  expect(search("")).toEqual([]);
  expect(search("zzzxqq")).toEqual([]);
});
