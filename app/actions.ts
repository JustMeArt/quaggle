"use server";

import { answers } from "@/content/answers";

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

  // answer is sent back so the form can show it again after React resets it
  return { correct: normalize(answer) === normalize(answers[id]), answer };
}
