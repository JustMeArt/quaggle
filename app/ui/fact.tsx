"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { facts } from "@/lib/facts";

// picked once per page load in the browser; the server can't pick, or its fact and the browser's would differ
const start = Math.floor(Math.random() * facts.length);
const noop = () => () => {};

// a random fact from the lessons, with a link to the lesson and a button for the next one
export function Fact() {
  const inBrowser = useSyncExternalStore(noop, () => true, () => false);
  const [i, setI] = useState(start);
  const { text, href } = facts[i];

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
          <button
            onClick={() => setI((i + 1) % facts.length)}
            className="ml-4 font-mono text-xs text-blueprint-muted hover:text-blueprint-foreground hover:underline"
          >
            Another fact
          </button>
        </p>
      )}
    </div>
  );
}
