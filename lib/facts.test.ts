import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { facts } from "./facts";

test.each(facts)("$href exists", ({ href }) => {
  expect(existsSync(`content/${href.replace("/courses/", "")}.mdx`)).toBe(true);
});
