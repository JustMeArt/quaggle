"use server";

import { answers } from "@/content/answers";

const normalize = (s: string) => s.trim().toLowerCase();

export async function checkAnswer(
  _prevState: { correct: boolean } | null,
  formData: FormData,
): Promise<{ correct: boolean }> {
  // anyone can POST here, so don't trust the form: values may be missing, files, or made up
  const id = formData.get("id");
  const answer = formData.get("answer");
  if (typeof id !== "string" || typeof answer !== "string") {
    return { correct: false };
  }

  // Object.hasOwn stops ids like "toString" from matching built-in object keys
  if (!Object.hasOwn(answers, id)) {
    return { correct: false };
  }

  return { correct: normalize(answer) === normalize(answers[id]) };
}
