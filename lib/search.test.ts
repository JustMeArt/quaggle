import { expect, test } from "vitest";
import { search } from "./search";

test("finds lessons, glossary terms and resources; title hits first", () => {
  const hits = search("bloch sphere");
  expect(hits[0].title.toLowerCase()).toContain("bloch");
  expect(hits.some((h) => h.group === "Glossary")).toBe(true);
  expect(hits.some((h) => h.href.startsWith("/courses/"))).toBe(true);
  expect(search("qiskit").some((h) => h.group === "Resources")).toBe(true);
  expect(search("")).toEqual([]);
  expect(search("zzzxqq")).toEqual([]);
});

test("the glossary term with that exact name is the first hit", () => {
  expect(search("Superposition")[0]).toMatchObject({ group: "Glossary", title: "Superposition" });
});

test("a lesson hit shows the searched word and opens at it", () => {
  const [hit] = search("Bell tests");
  expect(hit.text).toContain("Bell tests");
  expect(hit.href).toBe("/courses/intro/10#find=bell%20tests");
});

test("lesson text keeps kets and drops code comments", () => {
  const kets = search("bell state").map((h) => h.text).concat(search("superposition").map((h) => h.text)).join(" ");
  expect(kets).toMatch(/\|\d+⟩/);
  expect(kets).not.toMatch(/(^|[^|\d])\d+⟩/);
  expect(search("answers stay on the server")).toEqual([]);
});
