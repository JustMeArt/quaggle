"use server";

import { db } from "@/db";
import { certificate, progress } from "@/db/schema";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { courses } from "@/content/courses";
import { auth } from "@/lib/auth";
import { isCourseComplete, lessonAnswers } from "@/lib/progress";

type Result = { correct: boolean; answer: string };

const normalize = (s: string) => s.trim().toLowerCase();

export async function checkAnswer(
  _prevState: Result | null,
  formData: FormData,
): Promise<Result> {
  // anyone can POST here, so don't trust the form: values may be missing, files, or made up
  const course = formData.get("course");
  const id = formData.get("id");
  const answer = formData.get("answer");
  if (typeof course !== "string" || typeof id !== "string" || typeof answer !== "string") {
    return { correct: false, answer: "" };
  }

  // Object.hasOwn stops names like "toString" from matching built-in object keys;
  // checking the course first also stops paths like ../ reaching the import in lessonAnswers
  if (!Object.hasOwn(courses, course)) return { correct: false, answer };
  const answers: Record<string, string> = Object.assign({}, ...Object.values(await lessonAnswers(course)));
  if (!Object.hasOwn(answers, id)) return { correct: false, answer };

  const correct = normalize(answer) === normalize(answers[id]);

  // logged out: still check the answer, just don't save it
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { correct, answer };

  // one row per user, course and question; solved only goes false -> true, never back
  const row = { userId: session.user.id, course, questionId: id, solved: correct };
  if (correct) {
    await db
      .insert(progress)
      .values(row)
      .onConflictDoUpdate({
        target: [progress.userId, progress.course, progress.questionId],
        set: { solved: true },
      });
    // re-render the server parts of this page, so the lesson tick shows up right away
    refresh();
  } else {
    await db.insert(progress).values(row).onConflictDoNothing();
  }

  // answer is sent back so the form can show it again after React resets it
  return { correct, answer };
}

// Claim (or rename) the certificate for a finished course, then open it.
// The claim page only shows the form when all is fine, so a failing check here
// means someone posted by hand: throwing is enough.
export async function claimCertificate(formData: FormData) {
  const course = formData.get("course");
  const name = formData.get("name");
  if (typeof course !== "string" || !Object.hasOwn(courses, course)) throw new Error("Unknown course");
  if (typeof name !== "string") throw new Error("Name missing");
  const trimmed = name.trim();
  if (trimmed.length === 0 || trimmed.length > 100) throw new Error("Name must be 1-100 characters");

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Not signed in");
  if (!(await isCourseComplete(session.user.id, course))) throw new Error("Course not finished");

  // claiming again only fixes the name: id (the shared link) and issuedAt stay the same
  const [{ id }] = await db
    .insert(certificate)
    .values({ userId: session.user.id, course, name: trimmed })
    .onConflictDoUpdate({
      target: [certificate.userId, certificate.course],
      set: { name: trimmed },
    })
    .returning({ id: certificate.id });

  redirect(`/certificates/${id}`);
}
