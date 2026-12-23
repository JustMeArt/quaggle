"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

// Code, everywhere on the site: a dark window with a title bar and Copy, the same in light and dark mode.
// children: the coloured version (Shiki), without it the plain code is shown
export function CodeWindow({ title, code, children, className, preClassName }: { title: string; code: string; children?: ReactNode; className?: string; preClassName?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={cn("min-w-0 bg-code text-sm font-normal text-blueprint-foreground dark:outline dark:outline-code-bar", className)}>
      <div className="flex min-h-11 items-center justify-between bg-code-bar pl-4">
        <span>{title}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="h-11 px-4 outline-offset-[-3px] hover:bg-blueprint-foreground hover:text-code focus-visible:outline-2 focus-visible:outline-current"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre className={cn("overflow-auto p-4 font-mono leading-relaxed", preClassName)}>{children ?? code}</pre>
    </div>
  );
}
