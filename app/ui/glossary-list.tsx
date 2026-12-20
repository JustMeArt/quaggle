"use client";

import { useEffect, useState } from "react";

type Row = { term: string; def: string; example?: string; needs: { term: string; key: string }[]; key: string; href: string; label: string };

const letters = "abcdefghijklmnopqrstuvwxyz".split("");
const link = "underline underline-offset-4 hover:text-link";

// A–Z row + search box over the glossary; rows come sorted from the page.
// A term with an explanation opens under its row: on click, or when the page is opened at #term (yellow words in lessons link here).
export function GlossaryList({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string[]>([]); // terms opened, by name (|+⟩ has no key)
  const query = q.trim().toLowerCase();
  const shown = query ? rows.filter((r) => `${r.term} ${r.def} ${r.example ?? ""}`.toLowerCase().includes(query)) : rows;
  // first term per letter, the A–Z row jumps to it
  const first = new Map<string, string>();
  for (const r of shown) if (r.key && !first.has(r.key[0])) first.set(r.key[0], r.key);

  const show = (term: string) => setOpen((o) => (o.includes(term) ? o : [...o, term]));
  const toggle = (term: string) => setOpen((o) => (o.includes(term) ? o.filter((t) => t !== term) : [...o, term]));

  // the URL is outside React: open the term it points at, on load and on every # change (A–Z row, "Builds on")
  useEffect(() => {
    const fromHash = () => {
      const row = rows.find((r) => r.key && r.key === location.hash.slice(1));
      if (row) show(row.term);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, [rows]);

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
        {shown.map(({ term, def, example, needs, key, href, label }) => {
          const more = Boolean(example || needs.length);
          const isOpen = more && open.includes(term);
          return (
            <div key={term} id={key || undefined} className="grid scroll-mt-4 gap-1 py-4 sm:grid-cols-[14rem_1fr_16rem] sm:gap-6">
              <dt className="font-semibold">
                {more ? (
                  <button type="button" aria-expanded={isOpen} onClick={() => toggle(term)} className="flex cursor-pointer items-baseline gap-2 text-left hover:text-link">
                    <span aria-hidden className="inline-block w-3 font-mono text-xs text-muted-foreground">{isOpen ? "▾" : "▸"}</span>
                    {term}
                  </button>
                ) : (
                  <span className="pl-5">{term}</span>
                )}
              </dt>
              <dd className="text-muted-foreground">{def}</dd>
              <dd>
                {/* plain <a>, not <Link>: a full load is what scrolls to the term and marks it (:target) */}
                <a href={href} className="font-mono text-xs text-link hover:underline">
                  {label} <span aria-hidden>→</span>
                </a>
              </dd>
              {isOpen && (
                // the explanation: full width under the row, room to grow
                <dd className="mt-3 space-y-3 border-l-3 border-highlight pl-4 sm:col-span-3 sm:ml-5">
                  {example && <pre className="overflow-x-auto bg-muted p-3 font-mono text-sm">{example}</pre>}
                  {needs.length > 0 && (
                    <p className="text-sm">
                      Builds on:{" "}
                      {needs.map((n, i) => (
                        <span key={n.term}>
                          {i > 0 && " · "}
                          {/* |+⟩ and |−⟩ have no anchor (no letters in the key): open them in place */}
                          {n.key ? (
                            <a href={`#${n.key}`} onClick={() => show(n.term)} className={link}>{n.term}</a>
                          ) : (
                            <button type="button" onClick={() => show(n.term)} className={`cursor-pointer ${link}`}>{n.term}</button>
                          )}
                        </span>
                      ))}
                    </p>
                  )}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
      {shown.length === 0 && <p className="py-4 text-muted-foreground">No term matches “{q}”.</p>}
    </>
  );
}
