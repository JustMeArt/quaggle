# Site review notes (2026-12-20)

Running list from the design review. Sorted into PRs in part 3. All 8 PRs merged (#25–#32, follow-ups #33–#35).

## Agreed

- One column width for everything in a lesson/article: `##` heading line, code blocks, Bloch sphere and circuit boxes all end at the same right edge (now: heading line full width, code narrower than widgets)
- "On this page" list of the `##` sub topics in the empty right column, stays in view while scrolling, current section marked. Articles only (lessons already have the lesson list on the left). Needs ids on the `##` headings so the list can link to them
- Write articles with more `##` sub topics (so the list has something to show)

### Home + header
- Header too empty: more links (Courses, Articles, Playground, Glossary, maybe Resources). Lennart floated a left sidebar, open question
- Hero: drop the meaningless decoration ("SHEET 01 / 22", "REV A · PROTOTYPE") or make it real (e.g. real counts)
- Hero right half is empty: fill with something real and alive. Ideas: real metrics, an animation, the random fact, the latest article
- Hero text reads like an ad ("one-stop shop", stray capitals, no full stop): rewrite
- Home shows courses only: point to articles / playground / glossary / resources too
- Course tiles for signed-out visitors: maybe a "sign in to save progress" hint
- Design mockup with a different direction: Lennart wants to work on one (what direction: to discuss)

### Lesson page (all agreed)
- Lesson list on the left shows only "Lesson 1…10": show titles ("2 · Probability and squares")
- Lesson list scrolls away on long lessons: keep it in view (sticky), like the article "On this page" list
- Yellow highlight overused (terms, numbers, whole sentences): keep it for new terms only (the glossary ones). Means editing lesson MDX too
- Widths: text, code blocks and question boxes all differ (same fix as articles)
  - Why the code blocks are narrower (Lennart, 2026-12-20): text and code both get `max-w-[65ch]`, but `ch` is the width of a "0" in the element's own font. Code is mono at `text-sm`, so its 65ch comes out narrower than the text's. The `##` line has no max width, so it runs full width. PR 2 fix: one width on the column, not `ch` on each element
- Breadcrumb: "intro" lowercase vs "Intro" on tiles; "02" means nothing
- Prev/next show only "Lesson 3 →": show the lesson title
- "Loading lesson…" flash makes the footer jump: placeholder the size of the page

### Playground
- Widgets squeezed into 624px, right 40% empty: make them big here (larger sphere, wider circuit wires)
- Circuit numbers "1"/"0" vs sphere "1.000": use the fixed 3 decimals in the circuit too
- Bloch sphere numbers jumped with negative values (fixed in PR #25: sign slot, box grows to fit)
- Circuit: start with 2 qubits, "+ qubit" button to add more (limit to settle, simulator does 2-3 now)
- Keep "Build circuits · Open the playground →" in the footer here (Lennart: a random fact wouldn't fit)
- Cut for now (2026-12-20): S/T gates and a measure step in the circuit (sphere has X H Z S T, circuit only H X Z CNOT)
- "Show as Qiskit code" under the circuit: done (PR #37). Cut for now (2026-12-20): share a circuit by link; click a circuit qubit to see it on the sphere

### Glossary
- A–Z letter row + a search box
- Lesson links show the folder name ("quantum-algorithms · 4"): show "Quantum Algorithms · Lesson 4" or the lesson title
- Each term gets its own anchor (`/glossary#amplitude`). The lesson link jumps to the exact spot in the lesson where the term is introduced and marks it there (not yellow, a different highlight)
- Yellow terms in lessons link to their glossary entry (not hover, no box in the lesson). On /glossary a click opens the explanation under the term: tiny worked example, "builds on" links, bottom-up style. Intro terms first; the glossary is where the explanations get room to grow
  - Later (Lennart, 2026-12-20): the explanations are too thin. The glossary should give real help per term (more than one example: a proper bottom-up explanation). Write them when there's time; structure is in place (PR #38)

### Articles index
- Looks solid. Add a date (and reading time) per article once written; some styling later

### Resources
- Bug: "Caltech Ph219" label but the link goes to ph229
- Use the footer's watch/read/do icons on the resources page too (Lennart likes the icons more than the text labels)
- Footer repeating the top 3 on /resources is fine; maybe change which resources the footer shows

### Courses page
- Starting info per course: what it is, where to start
- Lennart doesn't really want the tiles (or their question squares) shown: rethink
- Page is almost empty: courses spaced out, maybe stacked under each other, each with a text box next to it saying what it is
- Categories for courses (only three now, but add categories and placeholder courses to design with)
- Update (2026-12-20, PR #35): after trying stacked rows, Lennart missed the IBM-style tiles, so the tiles are back with the description inside. Done 2026-12-20 from `design/references/course_titles_ibm.png`: two big featured tiles (photo half replaced by course info) + small tiles for all courses; whole site widened to `max-w-6xl`

### Footer
- Remove the "Another fact" button (gimmick; it also wraps oddly). Facts should be funny and light

### Mockup direction (Lennart, 2026-12-20) — on the back burner
- Lennart likes the black hole mockup but parks it: the site keeps its current design for now. A T3 Code theme is being made from it in a separate thread (lennart project)
- Mostly colour and styling. References in `design/mockup/`: two T3 Code themes (koi_pond: deep teal/green with dim pixel-art koi behind the content; shark_puccin: navy-violet with an ASCII-character shark and a dot grid) and `blackhole.png` (1-bit pixel-art black hole on charcoal)
- Decided: black, white and greys only; black hole as a full-page pixel background on the home page (stays put while you scroll, faint twinkling pixels everywhere, dust pulled in from the whole screen), no hero box, text at the left; grainy pixels; square panels stay (the T3 themes only showed the idea of a pixel-animated background)
- Home mockup: `design/mockup/home.html` (open the file in a browser)
- Idea: a pixelated black hole in the background that spins and pulls white pixels in. First canvas sketch drawn in code (disk turns, inner rings faster, dust spirals in and vanishes at the edge)

### Site-wide
- Two page-header styles (big plain title on playground/glossary/articles/resources vs pixel number + label on lessons/articles): pick one. **Decided (PR #33, certificate page fixed 2026-12-20):** big thin title on top-level pages, mono breadcrumb on pages inside another; pixel number + label only for sections inside a page

## Found, not yet discussed

- Tables don't render (needs `remark-gfm`)
- `###` / `####` headings have no style
- Phone: page scrolls sideways, "Sign in with GitHub" sticks out of the header
- White scrollbar on long code lines in dark mode
- Phone: "read 0" / "read 1" wrap in the Bloch number table
- Nested lists: big gap above the sub-items
- Article header is only "01 ARTICLE": no date, reading time, or link back to /articles

## PR plan (draft, part 3)

1. **Quick fixes** (PR #25): tables (`remark-gfm`), `###`/`####` styles, phone sideways scroll (sign-in button), dark code scrollbar, "read 0/1" wrap, nested list gap, Ph219 link, circuit 3 decimals, footer: drop "Another fact" button
2. **Reading column** (PR #26): one width for text, headings, code and widgets (lessons + articles); article "On this page" list (sticky, heading ids); article header with back link (date/reading time later)
3. **Lesson navigation** (PR #27): lesson titles in the sidebar, sticky sidebar, breadcrumb fix, prev/next with titles, loading placeholder
4. **Glossary** (PR #28): A–Z row, search box, readable lesson labels, term anchors, jump to the term in the lesson with its own highlight; yellow only for glossary terms (lesson MDX edits)
5. **Header + home** (PR #29): header links, hero text rewrite, real counts instead of "SHEET 01 / 22", hero right side, explore row
6. **Courses page** (PR #30): stacked rows, description per course, "start here", categories + placeholder course
7. **Playground** (PR #31): big widgets, circuit starts at 2 qubits with "+ qubit"
8. **Resources** (PR #32): watch/read/do icons

Open decisions: none left from this list (hero right side: Bloch sphere, PR #34; page headers: see Site-wide).
Cut for now (2026-12-20): S/T + measure in the circuit, share link, circuit qubit → sphere, funny facts rewrite, "sign in to save progress" hint on tiles.
