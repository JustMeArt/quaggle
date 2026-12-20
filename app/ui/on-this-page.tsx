"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

// The page itself is the store: headings and scroll position live in the DOM, not in React.
// Snapshots are strings so React can compare them; the server has no page, so it renders nothing.
// re-read on scroll, and when the page changes: on client navigation the new article streams in after this renders
const subscribe = (cb: () => void) => {
  addEventListener("scroll", cb, { passive: true });
  const seen = new MutationObserver(cb);
  seen.observe(document.body, { childList: true, subtree: true });
  return () => {
    removeEventListener("scroll", cb);
    seen.disconnect();
  };
};
// visible only: Next keeps the article you came from in the page, hidden, so going back is instant
const headings = () => [...document.querySelectorAll<HTMLHeadingElement>("article h2[id]")].filter((e) => e.checkVisibility());
// one "id<tab>text" line per ## heading
const list = () => headings().map((e) => `${e.id}\t${e.textContent}`).join("\n");
// current = the last heading that has scrolled past the top quarter of the screen
const current = () => headings().findLast((e) => e.getBoundingClientRect().top < innerHeight / 4)?.id ?? "";

// "On this page": the article's ## headings (ids from mdx-components.tsx), current one marked
export function OnThisPage() {
  const heads = useSyncExternalStore(subscribe, list, () => "");
  const active = useSyncExternalStore(subscribe, current, () => "");

  const items = heads ? heads.split("\n").map((l) => l.split("\t")) : [];
  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="sticky top-8 font-mono text-sm text-muted-foreground">
      <p className="mb-2 text-xs font-semibold tracking-widest text-foreground uppercase">On this page</p>
      {items.map(([id, text]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "location" : undefined}
          className={cn("block w-fit px-1 py-1 leading-snug", id === active ? "bg-highlight text-highlight-foreground" : "hover:text-foreground")}
        >
          {text}
        </a>
      ))}
    </nav>
  );
}
