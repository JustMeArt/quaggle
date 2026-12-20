import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // page.mdx counts as a page too (articles in app/articles/)
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  // content/courses.ts lists content/ with fs at runtime too, so ship the folder with every route
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Code blocks with a language (```python) are coloured at build time by Shiki: no JS reaches the browser.
// Plugin by name, options plain JSON: Turbopack is Rust and can't take JS functions.
// defaultColor false = colours only as --shiki-light/--shiki-dark variables, globals.css picks one.
export default createMDX({
  options: {
    // tables, strikethrough, task lists (GitHub-flavoured Markdown)
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [["@shikijs/rehype", { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false }]],
  },
})(nextConfig);
