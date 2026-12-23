import { cache } from "react";
import { headers } from "next/headers";
import { and, eq } from "drizzle-orm";
import { courses, titles } from "@/content/courses";
import { db } from "@/db";
import { progress } from "@/db/schema";
import { auth } from "@/lib/auth";
import type { Step } from "@/lib/path";

// Server only, and not in app/actions.ts on purpose: every export there becomes a public endpoint.

type Answers = Record<string, string>;

// Answers per lesson, read from each lesson's `export const answers`: { "1": { bit: "1" }, ... }
// Callers check the course exists first; the import path is built from it.
export async function lessonAnswers(course: string) {
  const out: Record<string, Answers> = {};
  const seen = new Set<string>();
  for (const page of courses[course]) {
    const mod = (await import(`@/content/${course}/${page}.mdx`)) as { answers?: Answers };
    out[page] = mod.answers ?? {};
    for (const id of Object.keys(out[page])) {
      // progress is saved per course + question id, so two lessons can't share one
      if (seen.has(id)) throw new Error(`Question id "${id}" used twice in course "${course}"`);
      seen.add(id);
    }
  }
  return out;
}

async function solvedIds(userId: string, course: string) {
  const rows = await db
    .select({ id: progress.questionId })
    .from(progress)
    .where(and(eq(progress.userId, userId), eq(progress.course, course), eq(progress.solved, true)));
  return new Set(rows.map((r) => r.id));
}

// Solved question ids of the signed-in visitor (empty when signed out).
// cache(): many components ask during one request, the database is asked once per course.
export const mySolved = cache(async (course: string) => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? solvedIds(session.user.id, course) : new Set<string>();
});

export async function isCourseComplete(userId: string, course: string) {
  const ids = Object.values(await lessonAnswers(course)).flatMap(Object.keys);
  const solved = await solvedIds(userId, course);
  return ids.length > 0 && ids.every((id) => solved.has(id));
}

// A course's lessons in order; `mine` adds the visitor's solved questions
export async function courseSteps(course: string, mine: boolean): Promise<Step[]> {
  const answers = await lessonAnswers(course);
  const solved = mine ? await mySolved(course) : new Set<string>();
  return courses[course].map((page) => {
    const ids = Object.keys(answers[page]);
    return { course, page, title: titles[course][page], total: ids.length, solved: ids.filter((id) => solved.has(id)).length };
  });
}
