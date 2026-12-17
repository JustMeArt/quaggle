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
  // React resets the form after an action; defaults from the last answer keep it filled in
  const last = result?.answer;

  return (
    <form
      action={formAction}
      className="my-6 max-w-lg rounded-lg border border-gray-300 p-4"
    >
      <input type="hidden" name="id" value={id} />
      <div className="mb-3 font-medium">{children}</div>

      {options ? (
        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 rounded border border-gray-200 px-3 py-2 hover:bg-gray-50 has-checked:border-blue-500 has-checked:bg-blue-50"
            >
              <input
                type="radio"
                name="answer"
                value={option}
                defaultChecked={last === option}
                required
              />
              {option}
            </label>
          ))}
        </div>
      ) : (
        <input
          type="text"
          name="answer"
          defaultValue={last}
          required
          aria-label="Your answer"
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
      )}

      <div className="mt-4 flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? "Checking…" : "Check"}
        </button>
        <p role="status">
          {result &&
            (result.correct ? (
              <span className="text-green-700">Correct!</span>
            ) : (
              <span className="text-red-700">Not quite, try again.</span>
            ))}
        </p>
      </div>
    </form>
  );
}
