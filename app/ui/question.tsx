"use client";

import { useActionState } from "react";
import { useParams } from "next/navigation";
import { checkAnswer } from "@/app/actions";
import { Button } from "@/components/ui/button";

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
  // the course comes from the URL (/courses/[course]/...), so lessons only write id="bit"
  const { course } = useParams<{ course: string }>();
  // React resets the form after an action; defaults from the last answer keep it filled in
  const last = result?.answer;

  return (
    <form action={formAction} className="my-8 border-l-3 border-primary bg-card p-6">
      <input type="hidden" name="course" value={course} />
      <input type="hidden" name="id" value={id} />
      <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase">check</span>
      <div className="mt-1 mb-4 font-semibold [&_p]:my-0">{children}</div>

      {options ? (
        <div>
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 border-b border-border p-3 hover:bg-accent has-checked:bg-accent has-checked:shadow-[inset_3px_0_var(--foreground)]"
            >
              <input
                type="radio"
                name="answer"
                value={option}
                defaultChecked={last === option}
                required
                className="accent-primary"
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
          className="w-full border-b border-input bg-background px-3 py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
      )}

      <Button type="submit" disabled={pending} className="mt-5 h-11 min-w-44 justify-between px-4">
        {pending ? "Checking…" : "Check answer"} <span aria-hidden>→</span>
      </Button>
      <p role="status">
        {result &&
          (result.correct ? (
            <span className="mt-3 block border-l-3 border-success px-3.5 py-2.5 text-sm text-success">✓ Correct</span>
          ) : (
            <span className="mt-3 block border-l-3 border-destructive px-3.5 py-2.5 text-sm text-destructive">× Not quite, try again</span>
          ))}
      </p>
    </form>
  );
}
