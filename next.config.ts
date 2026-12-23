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
// defaultColor false = colours only as --shiki-dark variables, used in globals.css.
// addLanguageClass: mdx-components.tsx reads it for the code window's title.
export default createMDX({
  options: {
    // tables, strikethrough, task lists (GitHub-flavoured Markdown)
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [["@shikijs/rehype", { themes: { dark: "github-dark" }, defaultColor: false, addLanguageClass: true }]],
  },
})(nextConfig);
