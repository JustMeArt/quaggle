"use client";

import { useState } from "react";

type Row = { term: string; def: string; example?: string; needs: { term: string; key: string }[]; key: string; href: string; label: string };

const letters = "abcdefghijklmnopqrstuvwxyz".split("");

// A–Z row + search box over the glossary; rows come sorted from the page
export function GlossaryList({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const shown = query ? rows.filter((r) => `${r.term} ${r.def}`.toLowerCase().includes(query)) : rows;
  // first term per letter, the A–Z row jumps to it
  const first = new Map<string, string>();
  for (const r of shown) if (r.key && !first.has(r.key[0])) first.set(r.key[0], r.key);

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Letters" className="flex flex-wrap font-mono text-sm">
          {letters.map((l) =>
            first.has(l) ? (
              <a key={l} href={`#${first.get(l)}`} className="px-1.5 py-1 uppercase hover:bg-accent">{l}</a>
            ) : (
              <span key={l} className="px-1.5 py-1 uppercase text-muted-foreground/40">{l}</span>
            ),
          )}
        </nav>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search terms"
          aria-label="Search terms"
          className="h-9 w-full border border-input bg-transparent px-3 text-sm sm:w-56"
        />
      </div>
      <dl className="divide-y divide-border border-t border-foreground">
        {shown.map(({ term, def, example, needs, key, href, label }) => (
          <div key={term} id={key || undefined} className="grid scroll-mt-4 gap-1 py-4 sm:grid-cols-[14rem_1fr_16rem] sm:gap-6">
            <dt className="font-semibold">{term}</dt>
            <dd className="min-w-0 space-y-3">
              <p className="text-muted-foreground">{def}</p>
              {example && <pre className="overflow-x-auto bg-muted p-3 font-mono text-sm">{example}</pre>}
              {needs.length > 0 && (
                <p className="text-sm">
                  Builds on:{" "}
                  {needs.map((n, i) => (
                    <span key={n.term}>
                      {i > 0 && " · "}
                      {/* |+⟩ and |−⟩ have no anchor (no letters in the key), so plain text */}
                      {n.key ? <a href={`#${n.key}`} className="underline underline-offset-4 hover:text-link">{n.term}</a> : n.term}
                    </span>
                  ))}
                </p>
              )}
            </dd>
            <dd>
              {/* plain <a>, not <Link>: a full load is what scrolls to the term and marks it (:target) */}
              <a href={href} className="font-mono text-xs text-link hover:underline">
                {label} <span aria-hidden>→</span>
              </a>
            </dd>
          </div>
        ))}
      </dl>
      {shown.length === 0 && <p className="py-4 text-muted-foreground">No term matches “{q}”.</p>}
    </>
  );
}
