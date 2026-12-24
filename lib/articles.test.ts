import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { articles } from "./articles";

// the index links every listed slug, so each needs its page
test.each(articles)("$slug has a page with its title", ({ slug, title }) => {
  expect(readFileSync(`app/articles/(article)/${slug}/page.mdx`, "utf8")).toContain(`title: "${title}"`);
});
