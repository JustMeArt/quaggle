"use client";

import { useEffect } from "react";

// Lessons opened from the search carry the searched words in the address (#find=bell%20test):
// mark each place they stand in the lesson (::highlight(found) in globals.css) and scroll to the first.
export function FindWord({ within }: { within: string }) {
  useEffect(() => {
    const run = () => {
      const query = new URLSearchParams(location.hash.slice(1)).get("find")?.trim().toLowerCase();
      const root = document.getElementById(within);
      CSS.highlights?.delete("found");
      if (!query || !root) return;

      const nodes: Node[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) nodes.push(walker.currentNode);
      const places = (words: string[]) =>
        nodes.flatMap((node) => {
          const text = node.textContent!.toLowerCase();
          return words.flatMap((word) => {
            const out: Range[] = [];
            for (let i = text.indexOf(word); i >= 0; i = text.indexOf(word, i + word.length)) {
              const range = new Range();
              range.setStart(node, i);
              range.setEnd(node, i + word.length);
              out.push(range);
            }
            return out;
          });
        });

      // the whole query if it stands there like that, else its words one by one
      const whole = places([query]);
      const found = whole.length ? whole : places(query.split(/\s+/));
      if (!found.length) return; // only in the title, which is at the top anyway
      // a browser without highlights still gets the jump
      if (CSS.highlights) CSS.highlights.set("found", new Highlight(...found));
      found[0].startContainer.parentElement?.scrollIntoView({ block: "center" });
    };
    run();
    addEventListener("hashchange", run);
    return () => {
      removeEventListener("hashchange", run);
      CSS.highlights?.delete("found");
    };
  }, [within]);
  return null;
}
