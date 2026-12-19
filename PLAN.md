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
   - [ ] References: 3-5 sites, screenshots + one line each in design/references/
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
16. [ ] Articles: what a quantum computer is (fill in the placeholder), ways to picture a qubit, physical vs logical qubits, simulator vs real hardware, hardware platforms, where things stand (dated), how to read a quantum paper (with a walk through one real paper). Placeholders and the `/articles` index are up (2026-12-20); writing each one comes later
    - Sources for later: my bookmarks from the summer school Discord (a lot of links), and a GitHub repo where people compiled every resource shared in that Discord. Also fits the resources page.
17. [x] Glossary: every term the courses define, one line each, linked to the lesson that introduces it

Noted, not now (2026-12-19, after the footer PR):
- Footer links overlap: "All resources" under the tiles and "Resources" under Learn both go to /resources. Clicking one, scrolling down and clicking the other doesn't jump back to the top (Next keeps the scroll position when the link points at the page you're already on).
- I go through every link on the resources page myself and filter/check them.
- A random fact, shown on the home page or in the footer's blue "Build circuits" band.
- Bloch sphere widget only shows the front circle (2D), not a 3D sphere; the probability rows have formatting issues. Fine as is for now.
- An `app-map.md`: every page and UI element (footer band, tiles, widgets...), what it's called and which file it lives in, so agents (and I) can find and name things quickly. Idea from a recent talk on guidance for agents working on UIs.

Carried over: design references, `/design-bench`. Maybe later: a profile page (progress + certificates), circuit questions checked by the simulator, Qiskit in the browser (Pyodide), a hardware and noise course.
Still out: forums, payments, leaderboards.
