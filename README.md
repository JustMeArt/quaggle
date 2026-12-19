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

## Workflow

`main` is the live site. GitHub blocks pushing to it directly; every change goes through a pull request:

```bash
git switch -c feature/short-name     # one branch per change
# ...commit...
git push -u origin feature/short-name
gh pr create --fill                   # or open the PR on GitHub
```

- Vercel builds a **preview deployment** for every PR and links it in the PR. Click through it before merging.
- Merge with **squash**: the PR becomes one commit on `main`, then the branch is deleted. Vercel deploys `main` to the live site.
- Afterwards: `git switch main && git pull`.

No separate long-lived `dev` branch: PR previews are the staging area.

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

Two Neon database branches:

- **`dev`**: used locally (`.env.local`) and by Vercel previews. Migrations go here first.
- **`main`**: the live site only.

When a PR with a migration is ready to merge, run it on `main` too, right before merging:

```bash
DATABASE_URL_UNPOOLED="<main direct connection string>" npx drizzle-kit migrate
```

(`npx neonctl connection-string main` prints it.) To start `dev` over from the live data: `npx neonctl branches reset dev --parent`.
