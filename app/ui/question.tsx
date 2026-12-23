"use client";

import { useActionState } from "react";
import { useParams } from "next/navigation";
import { checkAnswer } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// options given = multiple choice (one click answers), no options = fill in the blank
// A tile in the course's colour (--tile). n, of: "Question 1 of 2", the lesson page fills them in.
export function Question({ id, options, n, of, children }: { id: string; options?: string[]; n?: number; of?: number; children: React.ReactNode }) {
  const [result, formAction, pending] = useActionState(checkAnswer, null);
  // the course comes from the URL (/courses/[course]/...), so lessons only write id="bit"
  const { course } = useParams<{ course: string }>();
  // React resets the form after an action; the last answer keeps it filled in
  const last = result?.answer;

  return (
    <form action={formAction} className="on-tile mt-4 bg-(--tile) p-5 sm:p-8 [:not(form)+&]:mt-16">
      <input type="hidden" name="course" value={course} />
      <input type="hidden" name="id" value={id} />
      <p className="my-0 font-mono text-xs font-semibold tracking-widest uppercase">Question{n && ` ${n} of ${of}`}</p>
      <div className="mt-2 mb-5 text-xl leading-snug [&_p]:my-0">{children}</div>

      {options ? (
        <div className="grid gap-2">
          {options.map((option) => (
            // a submit button with a name sends its value along, so the click is the answer
            <button
              key={option}
              name="answer"
              value={option}
              aria-disabled={pending}
              onClick={(e) => pending && e.preventDefault()}
              className={cn(
                "border-2 border-current px-4 py-3 text-left outline-offset-2 hover:bg-white/45 focus-visible:outline-3 focus-visible:outline-current",
                last === option && (result?.correct ? "bg-cta-foreground text-mint hover:bg-cta-foreground" : "border-dashed line-through"),
              )}
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            name="answer"
            defaultValue={last}
            required
            autoComplete="off"
            aria-label="Your answer"
            className="h-13 w-56 max-w-full border-2 border-cta-foreground bg-white px-3.5 font-mono text-lg outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-current"
          />
          <Button type="submit" disabled={pending} className="h-13 bg-cta-foreground px-5 text-base font-semibold text-mint hover:bg-cta-foreground/85">
            {pending ? "Checking…" : "Check answer"}
          </Button>
        </div>
      )}

      {/* always one line high, so nothing jumps when the result shows up */}
      <p role="status" className="mt-3 mb-0 min-h-7 font-semibold">
        {pending ? options && "Checking…" : result && (result.correct ? "✓ Correct" : "× Not quite, try again")}
      </p>
    </form>
  );
}
