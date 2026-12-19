import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { articles } from "./articles";

// the index links every listed slug, so each needs its page
test.each(articles)("$slug has a page", ({ slug }) => {
  expect(existsSync(`app/articles/(article)/${slug}/page.mdx`)).toBe(true);
});
