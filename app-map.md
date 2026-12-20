# App map

What each page and UI part is called, and where it lives. Use these names when asking for a change ("the cover sheet", "the build band").

## Every page

| Part | What it is | File |
|---|---|---|
| Header | Pixel logo, links (Courses, Articles, Playground, Glossary, Resources; own row on phones), search box (icon linking to `/search` below 1024px), sign-in button | `app/layout.tsx` |
| Sign-in button | Shows "Sign in" or your name; asks for the session after load | `app/ui/auth-button.tsx` |
| Footer | Build band + resource tiles + link columns | `app/ui/footer.tsx` |
| Build band | Blue blueprint strip, "Build circuits", decorative circuit drawing | `app/ui/footer.tsx` (`CircuitDrawing`) |
| Random fact | "Did you know" line in the build band, one per page load; facts in `lib/facts.ts` | `app/ui/fact.tsx` |
| Resource tiles | Featured links (`featured: true` in `lib/resources.ts`) with watch/read/do icons | `app/ui/footer.tsx` |
| Link columns | "Learn" and "Project" lists | `app/ui/footer.tsx` (`columns`) |
| Footer link | Internal footer link that scrolls to the top when it points at the current page | `app/ui/footer-link.tsx` |
| Section label | Pixel number + uppercase mono label ("01 LEARNING PATHS"); numbered sections inside a page only, never a page header. Header jobs: big thin title = top-level pages, mono breadcrumb = pages inside another (lessons, articles) | `app/ui/section.tsx` (`SectionLabel`) |
| 404 page | | `app/not-found.tsx` |

## Pages

| URL | Parts | File |
|---|---|---|
| `/` | Cover sheet (blueprint hero with corner brackets, "Start learning" button, counts strip, live Bloch sphere "Try it: one qubit" in blueprint colours via `blueprint-widget`), Learning paths, Explore row (playground, articles, glossary, resources) | `app/page.tsx` |
| `/courses` | Course tiles, IBM-style, 2 wide (number, category, name, lesson count, what it is, "You need", question pixels, first-lesson link; whole tile opens lesson 1), greyed "Coming later" tile; text in `courseInfo`/`upcoming` | `app/courses/page.tsx`, `content/courses.ts` |
| `/courses/<course>/<n>` | Breadcrumb ("Courses / Intro / Lesson 2 of 10"), lesson sidebar (17rem, full-size text, numbered titles, ✓ ticks, sticky), lesson body, prev/next buttons with lesson titles | `app/courses/[course]/[page]/page.tsx`, content in `content/<course>/<n>.mdx` |
| `/courses/<course>/certificate` | Claim certificate | `app/courses/[course]/certificate/page.tsx` |
| `/certificates/<id>` | Shareable certificate, copy-link button | `app/certificates/[id]/page.tsx`, `app/ui/copy-link.tsx` |
| `/articles` | Article index ("coming soon" for drafts) | `app/articles/page.tsx`, list in `lib/articles.ts` |
| `/articles/<slug>` | One article, shared frame: breadcrumb "Articles / <title>" (`app/ui/article-crumb.tsx`), reading column, "On this page" list (sticky, wide screens only) | `app/articles/(article)/<slug>/page.mdx`, `app/articles/(article)/layout.tsx` |
| `/playground` | Big Bloch sphere (`big`) + wide circuit (2 qubits, "+ qubit" up to 4) | `app/playground/page.tsx` |
| `/resources` | Curated links by level, watch/read/do icons in blue squares (same as the footer tiles) | `app/resources/page.tsx`, data in `lib/resources.ts` |
| `/search?q=` | Site search: search box, results from lesson text, glossary, articles, resources (title hits first) | `app/search/page.tsx`, index in `lib/search.ts` |
| `/glossary` | A–Z row, search box, every course term with its example and "Builds on" links (intro so far), linked to the spot in its lesson (`#term-<key>`, outlined there) | `app/glossary/page.tsx`, `app/ui/glossary-list.tsx`, data in `lib/glossary.ts` |

## Shared pieces

| Part | What it is | File |
|---|---|---|
| Course tiles | IBM-style tiles with question pixels (one square per question, filled when solved) | `app/ui/section.tsx` (`CourseTiles`, `QuestionPixels`) |
| Lesson tick | ✓ in the sidebar when all a lesson's questions are solved | `app/ui/section.tsx` (`LessonTick`) |
| Bloch sphere (`<Qubit>`) | One qubit, drag the point, gate buttons, amplitude/probability table with bars. Front circle only by default; `phase` = whole 3D sphere, complex amplitudes, S/T | `app/ui/qubit.tsx`, math in `lib/bloch.ts` |
| Circuit playground (`<Circuit>`) | Place H/X/CNOT, see every amplitude, "Show as Qiskit code" with Copy (code from `qiskit()` in `lib/sim.ts`); `maxQubits` adds a "+ qubit" button, `cols` sets the wire length | `app/ui/circuit.tsx` |
| Question (`<Question>`) | Multiple choice or fill in the blank, checked on the server | `app/ui/question.tsx`, check in `app/actions.ts` + `lib/check.ts` |
| Button | shadcn button and its variants (`highlight` = yellow call to action) | `components/ui/button.tsx` |
| MDX components | Which tags lessons and articles can use; `##` headings get ids; `**bold**` is yellow only when it's a glossary term (`boldTerm`); `p`/`li` are `Para` so a clicked term opens its box | `mdx-components.tsx` |
| Term box | Click a yellow term in a lesson or article: box under the paragraph with definition, example, "Builds on" links (← back), link to the lesson that introduces it; examples in `lib/glossary.ts` (intro only so far) | `app/ui/term.tsx` |
| Reading column | One width (`max-w-2xl`) for text, code and widgets in lessons and articles | `app/courses/[course]/[page]/page.tsx`, `app/articles/(article)/layout.tsx` |
| On this page | Article's `##` headings, current one marked | `app/ui/on-this-page.tsx` |

## Behind the pages

| What | File |
|---|---|
| Colours, fonts, `blueprint-grid`, `blueprint-widget` (a widget's tokens swapped for blueprint colours) | `app/globals.css` |
| Simulator (`applyGate`, gates) | `lib/sim.ts` |
| Course list (one folder in `content/` = one course), lesson titles (first `# ` line), `courseName` | `content/courses.ts` |
| Progress and solved questions | `lib/progress.ts` |
| Login (Better Auth) | `lib/auth.ts`, `lib/auth-client.ts`, `app/api/auth/[...all]/route.ts` |
| Database schema | `db/` |
