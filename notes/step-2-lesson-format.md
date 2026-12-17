# Lesson format (step 2)

## Question
Which file format should course lessons use, so one dynamic route can show every lesson?

## Options
- **Markdown (.md):** easy to write. Text only, so no circuit diagrams or interactive parts.
- **MDX (.mdx):** Markdown plus components (diagrams, formulas, later maybe question blocks). Needs `@next/mdx` and an `mdx-components.tsx` file.
- **TS/JSON:** the text lives inside data. Hard to write by hand, so it's out.

## Decision
**MDX.** Lessons are written like Markdown, and components like circuit diagrams can go in later without switching formats.

Files live in `content/<course>/<page>.mdx` and are loaded with `await import(...)` in the `[course]/[page]` route (Next.js MDX guide, "Using dynamic imports"). Next.js bundles them at build time, so no `fs` is needed.

## What I gave up
- Plain `.md` files with no setup.
- Lessons can't be edited without a rebuild and deploy. That's fine while courses live in the repo.
