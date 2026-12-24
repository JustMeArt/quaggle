# App map

What each page and UI part is called, and where it lives. Use these names when asking for a change ("the cover sheet", "the build band").

## Every page

| Part | What it is | File |
|---|---|---|
| Header | Deep green strip (`on-blueprint`): pixel logo, links (Courses, Articles, Playground, Glossary, Resources; own row on phones), search box (icon linking to `/search` below 1024px), sign-in button | `app/layout.tsx` |
| Sign-in button | Shows "Sign in" or your name; asks for the session after load | `app/ui/auth-button.tsx` |
| Footer | Random fact on a pale strip, then deep green with big links and the name in big pixel letters | `app/ui/footer.tsx` |
| Random fact | Big "Did you know?" line in the footer's pale strip, one per page load, links to its lesson; facts in `lib/facts.ts` | `app/ui/fact.tsx` |
| Link columns | "Learn", "Try" and "Project" lists | `app/ui/footer.tsx` (`columns`) |
| Footer link | Internal footer link that scrolls to the top when it points at the current page | `app/ui/footer-link.tsx` |
| 404 page | Three big pixel digits that flicker, then settle on 404; "Measure again" (`Measured`) | `app/not-found.tsx`, `app/ui/measured.tsx` |

## Pages

| URL | Parts | File |
|---|---|---|
| `/` | Openings (three that take turns every 30s, with tabs and Pause: "One dot at a time" = live double slit, "Colder than space" = cooling machine drawing, "Until you look" = 0/1 cells to measure), course tiles (looks in `looks`), coral playground band, "Read around it" (lead story + two, `stories`, drawn by `Story`) | `app/page.tsx`, `app/ui/openings.tsx` (dots math in `lib/slits.ts`), drawings in `app/ui/home-art.tsx` |
| `/courses` | One long circuit. Opening (deep green, coral start/continue button, jump links, \|0⟩ where the wire begins), one colour band per course (colour and drawing in `looks`; number, headline, "You need", start/continue/certificate button on the left, the wire with every lesson as a gate on the right), dashed "Coming later" end. Finished lessons fill in, "You are here" marks the next one (`nextUp`); text in `courseInfo`/`upcoming` | `app/courses/page.tsx`, `content/courses.ts`, `lib/path.ts` |
| `/courses/<course>/<n>` | Band in the course's colour (`tile` in `courseInfo`) with title and pixel lesson number; the course's wire down the side with every lesson as a gate (along the band on narrow screens, numbers only), finished ones filled in; lesson body; deep green "Next" band | `app/courses/[course]/[page]/page.tsx`, content in `content/<course>/<n>.mdx` |
| `/courses/<course>/certificate` | Get your certificate: band in the course's colour with the name to fill in, the course's wire at the bottom (`Wire`). Other versions: already claimed (view or fix the name), lessons left, signed out | `app/courses/[course]/certificate/page.tsx` |
| `/certificates/<id>` | Shareable certificate: sheet in the course's colour next to 900 double-slit dots (`Dots`) that its id decides; copy link, print or save as PDF (one A4 page), "Take this course" | `app/certificates/[id]/page.tsx`, `app/ui/copy-link.tsx`, dots in `lib/slits.ts` (`seededRun`) |
| `/articles` | Big title, area buttons (All, Basics, Hardware, Research), the first article as one big story (`BigStory`), the rest three in a row (`Story`) | `app/articles/page.tsx`, `app/ui/article-list.tsx`, list in `lib/articles.ts` |
| `/articles/<slug>` | One article, shared frame: band in the area's colour (breadcrumb "Articles / Hardware", title, about, picture), reading column, "On this page" list (sticky, wide screens only), "Keep reading" (the next two). Drafts show a "still being written" note instead of text | `app/ui/article-frame.tsx`, text only in `app/articles/(article)/<slug>/page.mdx` |
| `/playground` | Circuit workbench on deep green (gates, ready-made circuits, live Qiskit code, result columns, "Measure 200 times"), then the whole Bloch sphere on mint | `app/playground/page.tsx`, `app/ui/workbench.tsx`, `app/ui/bloch-sphere.tsx` |
| `/resources` | Deep green opening with three big buttons (Watch, Read, Do) that show one kind only, second click = all; then a wall of tiles per level, colour = kind (watch mint, read pale, do coral), pixel number and one line on who it's for (`when`) | `app/resources/page.tsx`, `app/ui/resource-wall.tsx`, data and icons in `lib/resources.ts` |
| `/search?q=` | Site search: deep green opening with the big search field and buttons to show one kind only (`&show=`), the best match as a big tile (`Best`; a glossary term of that name wins), then a list (`Row`). Searches lesson text, glossary, articles, resources. A lesson opens at the searched word, marked coral (`<FindWord>`, `#find=`) | `app/search/page.tsx`, index in `lib/search.ts`, `app/ui/find-word.tsx` |
| `/glossary` | Deep green opening with the big search field; sticky row to jump (letters or courses) and to sort (A to Z, course order); pixel letters beside the terms. A click opens a tile under the term, a second one closes it: example, "Builds on", "And before that", "Leads to", link to the spot in its lesson (`#term-<key>`). Opens by itself at `#<key>` | `app/glossary/page.tsx`, `app/ui/glossary-list.tsx`, data in `lib/glossary.ts` |

## Shared pieces

| Part | What it is | File |
|---|---|---|
| Question pixels | One square per question, filled when solved; on the home page tiles | `app/ui/section.tsx` (`QuestionPixels`) |
| Build-up (`<BuildUp>`) | A drawing that builds itself up once when it scrolls into view | `app/ui/build-up.tsx`, `build-up` in `app/globals.css` |
| Story | An article as a link: picture, area, headline. The area picks the colour (`areaTile`), the slug the drawing (`art`); home page, `/articles`, "Keep reading" | `app/ui/story.tsx`, drawings in `app/ui/home-art.tsx` |
| Lesson gate | A lesson as a gate on the wire, filled in when all its questions are solved | `app/ui/section.tsx` (`Gate`, `MyGate`) |
| Code window | Dark box with title bar and Copy, for ```python / ```bash blocks, the playground and lesson circuits | `app/ui/code-window.tsx` |
| Bloch sphere (`<Qubit>`) | One qubit, drag the point, gate buttons, amplitude/probability table with bars. Front circle only; the whole sphere with S/T is `<BlochSphere>` (playground) | `app/ui/qubit.tsx`, turning in `app/ui/use-turn.ts`, math in `lib/bloch.ts` |
| Circuit playground (`<Circuit>`) | Place H/X/CNOT, see every amplitude, "Show as Qiskit code" with Copy (code from `qiskit()` in `lib/sim.ts`). Lessons only; the playground has `<Workbench>` | `app/ui/circuit.tsx` |
| Question (`<Question>`) | Tile in the course's colour. Multiple choice (one click answers) or fill in the blank, checked on the server | `app/ui/question.tsx`, check in `app/actions.ts` + `lib/check.ts` |
| Button | shadcn button and its variants (`cta` = coral call to action) | `components/ui/button.tsx` |
| MDX components | Which tags lessons and articles can use; `##` headings get ids; `**bold**` is mint only when it's a glossary term (`boldTerm`) and links to its `/glossary#<key>` entry | `mdx-components.tsx` |

| Reading column | One width (`max-w-2xl`) for text, code and widgets in lessons and articles | `app/courses/[course]/[page]/page.tsx`, `app/ui/article-frame.tsx` |
| On this page | Article's `##` headings, current one marked. Sticky on the right from 1024px; from 1536px on the left | `app/ui/on-this-page.tsx` |
| Article pictures | `Chip`, `Energies`, `Cable`, `Cancel`, `Many`: drawings on blueprint paper, orange marks what the text is about. In the text column, from 1536px to its right, at most two on one screen. `Machine` is the fridge itself: home page, and the first article's picture (`Fridge` in `home-art.tsx`) | `app/ui/article-figures.tsx`, `swing` and `jump` in `app/globals.css` |

## Behind the pages

| What | File |
|---|---|
| Colours (deep green = openings/header/drawings, coral `cta` = the thing to press, mint `highlight` = glossary terms and "you are here"), fonts, `blueprint-grid`, `on-blueprint` / `on-tile` (colour names swapped for parts on deep green / on the flat tiles) | `app/globals.css` |
| Simulator (`applyGate`, gates) | `lib/sim.ts` |
| Course list (one folder in `content/` = one course), lesson titles (first `# ` line), `courseName` | `content/courses.ts` |
| Progress and solved questions | `lib/progress.ts` |
| Login (Better Auth) | `lib/auth.ts`, `lib/auth-client.ts`, `app/api/auth/[...all]/route.ts` |
| Database schema | `db/` |
