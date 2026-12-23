"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

// picked once per page load in the browser; the server can't pick, or its fact and the browser's would differ
const pick = Math.random();
const noop = () => () => {};

// a random fact from the lessons, with a link to the lesson
export function Fact({ facts }: { facts: { text: string; href: string; label: string }[] }) {
  const inBrowser = useSyncExternalStore(noop, () => true, () => false);
  const { text, href, label } = facts[Math.floor(pick * facts.length)];

  return (
    // min-h keeps the strip about the same height before the fact appears
    <div className="min-h-41 md:min-h-32">
      {inBrowser && (
        <>
          <p className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-light tracking-tight text-balance">{text}</p>
          <Link href={href} className="mt-4.5 inline-block underline decoration-1 underline-offset-5 hover:decoration-3">
            {label} <span aria-hidden>→</span>
          </Link>
        </>
      )}
    </div>
  );
}
