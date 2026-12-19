# Quaggle build plan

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
