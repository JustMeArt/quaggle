# Quaggle build plan

One main topic per step. Each step: research question, docs first, compare options, one-page decision note, I write the important code, review, explain it back.
Start a new thread per step: "We're on step N, see PLAN.md."

1. [x] Next.js app, home page, deployed on Vercel through GitHub
2. [x] One course from repo files: dynamic route `/courses/[course]/[page]`, reading pages only. Topic: dynamic routes, lesson file format (Markdown vs MDX vs TS/JSON), reading files with `fs` on the server
3. [ ] Question pages (multiple choice, fill in the blank), answers checked on the server. Topic: Server Actions vs route handlers vs tRPC
4. [ ] Database: PostgreSQL + Drizzle, saving progress. Topic: schema, migrations, hosted Postgres options
5. [ ] Login: accounts to save progress. Topic: compare auth libraries
6. [ ] Certificates: course completed, shareable link

Separate sub-project/thread: design system (finder/filter/judge agent workflow vs a single agent).
Out of v1: running visitor code, leaderboards, forums, payments, final exam.
