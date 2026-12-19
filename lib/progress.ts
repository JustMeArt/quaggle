import { and, count, eq, inArray } from "drizzle-orm";
import { answers } from "@/content/answers";
import { db } from "@/db";
import { progress } from "@/db/schema";

// Not in app/actions.ts on purpose: every export there becomes a public endpoint,
// and anyone could then ask "has user X finished course Y?".
// ponytail: questions belong to a course by id prefix ("intro-bit"), step 7 replaces this
export async function isCourseComplete(userId: string, course: string) {
  const ids = Object.keys(answers).filter((id) => id.startsWith(`${course}-`));
  if (ids.length === 0) return false;

  const [{ solved }] = await db
    .select({ solved: count() })
    .from(progress)
    .where(and(eq(progress.userId, userId), eq(progress.solved, true), inArray(progress.questionId, ids)));

  return solved === ids.length;
}
