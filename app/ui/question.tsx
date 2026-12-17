"use client";

import { useActionState } from "react";
import { checkAnswer } from "@/app/actions";

// options given = multiple choice, no options = fill in the blank
export function Question({
  id,
  options,
  children,
}: {
  id: string;
  options?: string[];
  children: React.ReactNode;
}) {
  const [result, formAction, pending] = useActionState(checkAnswer, null);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      {children}
      {options ? (
        options.map((option) => (
          <label key={option} className="block">
            <input type="radio" name="answer" value={option} required /> {option}
          </label>
        ))
      ) : (
        <input type="text" name="answer" required className="border" />
      )}
      <button type="submit" disabled={pending}>
        Check
      </button>
      {result && <p>{result.correct ? "Correct!" : "Not quite, try again."}</p>}
    </form>
  );
}
