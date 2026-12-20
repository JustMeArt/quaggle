"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { facts } from "@/lib/facts";

// picked once per page load in the browser; the server can't pick, or its fact and the browser's would differ
const start = Math.floor(Math.random() * facts.length);
const noop = () => () => {};

// a random fact from the lessons, with a link to the lesson
export function Fact() {
  const inBrowser = useSyncExternalStore(noop, () => true, () => false);
  const { text, href } = facts[start];

  return (
    // min-h keeps the band the same height before the fact appears
    <div className="min-h-12 max-w-2xl text-sm">
      {inBrowser && (
        <p>
          <span className="mr-2 font-mono text-xs font-semibold tracking-widest text-blueprint-muted uppercase">Did you know</span>
          {text}{" "}
          <Link href={href} className="whitespace-nowrap text-blueprint-muted underline underline-offset-4 hover:text-blueprint-foreground">
            Lesson <span aria-hidden>→</span>
          </Link>
        </p>
      )}
    </div>
  );
}
