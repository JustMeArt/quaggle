"use client";

import { useActionState } from "react";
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
  // React resets the form after an action; defaults from the last answer keep it filled in
  const last = result?.answer;

  return (
    <form action={formAction} className="my-8 border border-border">
      {/* retro window title bar (design/references: delirium) */}
      <div className="flex items-center gap-2 border-b border-border bg-primary py-1 pr-1 pl-3 font-mono text-xs tracking-widest text-primary-foreground uppercase">
        <span className="flex-1">question</span>
        <span aria-hidden className="grid size-4 place-items-center border border-primary-foreground">×</span>
      </div>
      <div className="p-5">
        <input type="hidden" name="id" value={id} />
        <div className="mb-3 font-semibold [&_p]:my-0">{children}</div>
  
        {options ? (
          <div className="-space-y-px">
            {options.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-2 border border-input px-3 py-2 hover:bg-accent hover:text-accent-foreground has-checked:bg-primary has-checked:text-primary-foreground"
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  defaultChecked={last === option}
                  required
                  className="accent-current"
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
            className="w-full border border-input bg-background px-3 py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        )}
  
        <div className="mt-4 flex items-center gap-3">
          <Button type="submit" disabled={pending} className="font-mono tracking-widest uppercase">
            {pending ? "Checking…" : "Check"}
          </Button>
          <p role="status">
            {result &&
              (result.correct ? (
                <span className="bg-success px-2 py-1 font-mono text-xs tracking-widest text-background uppercase">✓ Correct</span>
              ) : (
                <span className="border border-dashed border-destructive px-2 py-1 font-mono text-xs tracking-widest text-destructive uppercase">× Not quite, try again</span>
              ))}
          </p>
        </div>
      </div>
    </form>
  );
}
