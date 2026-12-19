# Quaggle

Learn quantum computing from zero: short lessons with questions, progress saved per account, a shareable certificate per finished course.

Live: https://quaggle.vercel.app

Built with Next.js (App Router, Cache Components), MDX lessons, Drizzle + Postgres on Neon, Better Auth (GitHub login), Tailwind + shadcn/ui. Deployed on Vercel from `main`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

`.env.local` needs:

| Variable | What |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection (the app) |
| `DATABASE_URL_UNPOOLED` | Neon direct connection (migrations) |
| `BETTER_AUTH_SECRET` | random secret for sessions |
| `BETTER_AUTH_URL` | `http://localhost:3000` locally, the site URL on Vercel |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | GitHub OAuth app, callback `<BETTER_AUTH_URL>/api/auth/callback/github` |

## Add a course

Make a folder in `content/`. The folder name is the course URL and title (`qubit-gates` → "Qubit gates"). Every `N.mdx` in it is a lesson, in number order:

```mdx
export const answers = { spin: "up", gate: "hadamard" };

# Lesson title

Text in Markdown, then a question:

<Question id="spin">Fill in the blank: ___</Question>

<Question id="gate" options={["hadamard", "pauli-x"]}>Multiple choice</Question>
```

- `answers` maps each question id to its correct answer (case and spaces at the ends don't matter). It never reaches the browser.
- Question ids must be unique within the course; a repeat throws an error.
- Renaming a question id or the folder loses saved progress for it.

## Database

```bash
npm run db:generate   # after changing db/schema.ts: writes a migration to drizzle/
npm run db:migrate    # applies it to the database in .env.local
npm run db:studio     # browse the data
```

If local and live use the same Neon database, a migration reaches the live site immediately: push the matching code right after.
