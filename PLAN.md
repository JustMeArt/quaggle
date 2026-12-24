# Quaggle build plan

## v1

One main topic per step. Claude teaches and points to official docs, I read and ask questions, Claude writes the code and shows the parts worth learning from.
Start a new thread per step: "We're on step N, see PLAN.md."

1. [x] Next.js app, home page, deployed on Vercel through GitHub
2. [x] One course from repo files: dynamic route `/courses/[course]/[page]`, reading pages only. Topic: dynamic routes, lesson file format (Markdown vs MDX vs TS/JSON), reading files with `fs` on the server
3. [x] Question pages (multiple choice, fill in the blank), answers checked on the server. Topic: Server Actions vs route handlers vs tRPC
4. [x] Database: PostgreSQL + Drizzle, saving progress. Topic: schema, migrations, hosted Postgres options
5. [x] Login: accounts to save progress. Topic: compare auth libraries
6. [x] Certificates: course completed, shareable link
7. [x] Ready for content: adding a course = dropping in a folder (no hand-kept course list, answers and course link not by id prefix), progress shown (tiles, lesson ticks), production check on Vercel (env, OAuth callback, migrations on Neon), 404 page, page metadata, real README. Then: write courses.

Separate sub-project/thread: design system (finder/filter/judge agent workflow vs a single agent). Start it after step 4, before step 5, so login and certificate screens are built on it.
   - [x] Background: shadcn theming, subagents vs skills (token-auditor experiment)
   - [x] References: 3-5 sites, screenshots + one line each in design/references/
   - [x] Install shadcn/ui
   - [x] Finder / filter / judge agents, run them
   - [x] Single agent on the same input, compare (first round, see design/benchmarks.md)
   - [x] Apply winning tokens (+ success token), restyle home, lesson, question

Later (needs talking over): a benchmark skill, e.g. `/design-bench 3`, that runs pipeline and single agent N rounds unattended, logs design/benchmarks.md and summarizes (about 230k tokens per round; could work for any agent setup with fixed inputs and a ruler).

Out of v1: running visitor code, leaderboards, forums, payments, final exam.

## v2: courses first, with things to play with

Quaggle is one friendly place that gets the idea across without scaring anyone. It's not a full platform like IBM Learning. Content comes first. Widgets are there to make a lesson click, not to be the product. Readers should leave able to run Qiskit on their own machine.

8. [x] Qiskit course: install Python + Qiskit locally, build and run the Bell state, read the counts. Lessons show Qiskit code, question pages fill in the blanks in code (`qc.__(0)`). Topic: syntax highlighting for code in MDX, writing a course that starts from the intro
9. [x] Bloch sphere: one qubit, drag the point and watch the amplitudes and probabilities change; gate buttons (X, H, Z) move it. Used inside intro lessons. Topic: client components (`"use client"`), React state, drawing with SVG
10. [x] Circuit playground: the C `applyGate` simulator ported to TypeScript, place H/X/CNOT on 2-3 qubits, see the amplitudes. Topic: a plain TS module shared by browser and server
11. [x] Tests + CI: Vitest for the simulator and the answer checks, GitHub Actions on every PR. Topic: testing in JS compared with C
12. [x] Course 3 (`quantum-algorithms`): phase and Dirac notation, then Deutsch-Jozsa and Bernstein-Vazirani (order of quantum-plan.md), with widgets on the reading pages and Qiskit exercises to run locally

## v3: more than courses

Courses pause until I've caught up with them myself. The site grows around them instead: places to look things up, play, and read. Articles follow my own learning (the March topics in quantum-plan.md), and I read each one before it goes up.

13. [x] Footer like IBM Learning's (Learn, Additional resources, Project) + an articles route (`app/articles/<slug>/page.mdx`), first article "What is a quantum computer?" (placeholder for now). Topic: MDX files as pages (`pageExtensions`), layouts
14. [x] Resources page: curated links with one line each (watch, read, do), grouped by level; the footer's resources column points to it
15. [x] Playground page: the Bloch sphere and circuit playground on their own, outside lessons
16. [ ] Articles. Placeholders and the `/articles` index are up (2026-12-20). Scope (2026-12-24):
    - An article answers a question the courses leave open but someone in the field should be able to answer. One question each, 5 to 10 minutes, no exercises
    - For anyone curious, no knowledge required: every article stands on its own and can be read at any time, in any order. Links to lessons and other articles are extras, never prerequisites
    - No news feed. "Where things stand" carries a date and gets refreshed now and then. I read and understand each article before it goes up
    - [x] Writing guideline: `writing/guideline.md` (2026-12-24)
    - [x] Talk about writing: what is the style and vision of a Quaggle article? Might become a small guideline `.md` or a skill for our way of writing. Comes before drafting any article. References collected in `writing/references.md` (2026-12-24), to react to like the design ones
    - Vision (2026-12-24): every time the reader would ask "why?", the article answers it or openly says it stops there. Go down until the "why" is settled, then stop. Reasons, not names
    - Method: baseline written from the vision alone, `writing/baseline-1.md` (facts in `baseline-1-sources.md`). I mark gap (still asking "why?"), slop (says nothing), lost (had to reread); the marks become the guideline
    - Written first: What is a quantum computer?
        - My angle (2026-12-24): start from the physical machine. It looks so weird, why? It gets cooled, why? All that for one thing at the bottom: what is it, and how does it work? Can link to later articles, e.g. on the different chips
        - Goal: the reader finally gets the full picture, in understandable words and a solid amount of them. Not an overview, not an information dump, no industry sugar coating
        - Depth is still open: "tiny circuits that can be 0, 1 or both" is not good enough, but what a measurement measures and how that becomes information can run out of scope
        - Before drafting, talk through: what is the important information, and what should the reader understand at the end?
    - [x] What is a quantum computer? is live (2026-12-24), text in its `page.mdx`. Its line: the machine, the chip, the cold, what makes it different, what it's good for, what's in the way. How a qubit behaves and how it computes are articles of their own. Facts checked in `writing/sources-what-is-a-quantum-computer.md`. Next: a friend who knows nothing reads it
    - [x] Pictures next to the text (chip, energies, cable, waves, many qubits, and the fridge on top; `app/ui/article-figures.tsx`)
    - Drafts from the text we cut: What is a qubit? (`writing/draft-what-is-a-qubit.md`), How does a quantum computer compute? (`writing/draft-how-it-computes.md`)
    - New topics from the baseline (2026-12-24): The chip at the bottom; Measuring (how a qubit is read, why reading destroys "both"); today's quantum computers and what they can do (linked from "What is stopping us?", probably the same article as "where things stand")
    - The others, in no order: What is a qubit actually made of? (was "hardware platforms": superconducting, trapped ions, neutral atoms, photons, spins in silicon), physical vs logical qubits, simulator vs real hardware, ways to picture a qubit, where things stand, how to read a quantum paper (with a walk through one real paper)
    - Saved links (GQSS 2026) get one label each: source for an article, resources page, or drop. From the big GitHub lists, only take what fits an article
    - Sources for later: my bookmarks from the summer school Discord (a lot of links), and a GitHub repo where people compiled every resource shared in that Discord. Also fits the resources page.
17. [x] Glossary: every term the courses define, one line each, linked to the lesson that introduces it
18. [x] Cleanup: footer's double "Resources" link removed and footer links to the current page scroll to the top, Bloch widget numbers fixed-width (no more rewrap/wobble while dragging), `app-map.md` naming every page and UI part
19. [x] 3D Bloch sphere with phase: complex amplitudes, the point moves over the whole sphere (not just the front circle), S/T gates turn it around the z axis. Topic: complex numbers in TS, 3D projection in SVG (or a library?)

20. [x] Random fact in the footer's blue "Build circuits" band: one fact per page load, each from a lesson and linked to it, "Another fact" button. Topic: why a random pick must happen in the browser (hydration)
21. [ ] Glossary examples: talk them through first, they need a conversation of their own (2026-12-23). Drafts for the 28 Qiskit and algorithm terms are on the branch `glossary-examples`, not live.
    - What should an example do for someone who looks a term up, and how long may it be? Goal from the review: real help per term, bottom-up, more than one example
    - Then go through the drafts. Look closely at Complex number (uses `i`, which no lesson explains), Matrix (long) and Phase oracle (dense). Do the 24 Intro examples need the same?

22. [x] The last pages with the old look (2026-12-23): certificate (its own double-slit dots, print), get certificate, 404, search. Mockup in `design/mockup/rest.html`

Noted, not now (2026-12-19, after the footer PR):
- I go through every link on the resources page myself and filter/check them.

Carried over: design references, `/design-bench`. Maybe later: a profile page (progress + certificates), circuit questions checked by the simulator, Qiskit in the browser (Pyodide), a hardware and noise course.
Still out: forums, payments, leaderboards.
