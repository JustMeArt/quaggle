"use server";

import { answers } from "@/content/answers";
import { db } from "@/db";
import { progress } from "@/db/schema";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

type Result = { correct: boolean; answer: string };

const normalize = (s: string) => s.trim().toLowerCase();

export async function checkAnswer(
  _prevState: Result | null,
  formData: FormData,
): Promise<Result> {
  // anyone can POST here, so don't trust the form: values may be missing, files, or made up
  const id = formData.get("id");
  const answer = formData.get("answer");
  if (typeof id !== "string" || typeof answer !== "string") {
    return { correct: false, answer: "" };
  }

  // Object.hasOwn stops ids like "toString" from matching built-in object keys
  if (!Object.hasOwn(answers, id)) {
    return { correct: false, answer };
  }

  const correct = normalize(answer) === normalize(answers[id]);

  // logged out: still check the answer, just don't save it
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { correct, answer };

  // one row per user and question; solved only goes false -> true, never back
  const row = { userId: session.user.id, questionId: id, solved: correct };
  if (correct) {
    await db
      .insert(progress)
      .values(row)
      .onConflictDoUpdate({
        target: [progress.userId, progress.questionId],
        set: { solved: true },
      });
  } else {
    await db.insert(progress).values(row).onConflictDoNothing();
  }

  // answer is sent back so the form can show it again after React resets it
  return { correct, answer };
}
