"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Link = { term: string; id: string };
type Row = Link & { letter: string; course: string; def: string; example?: string; needs: Link[]; below: Link[]; leads: Link[]; href: string; label: string };
type Course = { id: string; name: string; tile: string };

const letters = ["|⟩", ..."abcdefghijklmnopqrstuvwxyz"];
const anchor = (group: string) => `at-${group === "|⟩" ? "ket" : group}`;
// jumps stop below the sticky row, which has two lines on phones
const stop = "scroll-mt-28 md:scroll-mt-14";

// The whole glossary page (design/mockup/glossary.html); rows come in course order.
// A click on a term opens its tile underneath, a second one closes it. Opened at #term (mint words in lessons
// link here) it shows that term open.
export function GlossaryList({ rows, courses }: { rows: Row[]; courses: Course[] }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"az" | "course">("az");
  const [open, setOpen] = useState<string[]>([]); // ids
  const query = q.trim().toLowerCase();

  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((t) => t !== id) : [...o, id]));
  // a link to another term: it may be hidden by the search, and it may be the # we're already at
  const follow = (id: string) => {
    if (!shown.some((r) => r.id === id)) setQ("");
    setOpen((o) => (o.includes(id) ? o : [...o, id]));
  };

  // the URL is outside React: open the term it points at, on load and on every # change (also going back)
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.slice(1);
      if (rows.some((r) => r.id === id)) setOpen((o) => (o.includes(id) ? o : [...o, id]));
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, [rows]);

  // terms whose name matches come before those that only mention the word
  const named = (r: Row) => r.term.toLowerCase().includes(query);
  const shown = rows.filter((r) => `${r.term} ${r.def} ${r.example ?? ""}`.toLowerCase().includes(query));
  const groups: { id: string; name: string; rows: Row[] }[] = query
    ? [{ id: "found", name: "Found", rows: shown.toSorted((a, b) => Number(named(b)) - Number(named(a))) }]
    : sort === "course"
      ? courses.map((c) => ({ ...c, rows: rows.filter((r) => r.course === c.id) }))
      : letters.map((l) => ({ id: l, name: l, rows: rows.filter((r) => r.letter === l).toSorted((a, b) => a.id.localeCompare(b.id)) }));
  const jumps = sort === "course" ? courses : letters.map((l) => ({ id: l, name: l }));

  return (
    <>
      <div className="on-blueprint">
        <div className="mx-auto grid max-w-6xl items-end gap-x-18 gap-y-7 px-4 pt-11 pb-9 md:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.12] font-light tracking-tight">Glossary</h1>
            <p className="mt-3 max-w-[40ch] text-muted-foreground">Every term from the courses in plain words, with the lesson that explains it.</p>
          </div>
          <label className="flex items-center gap-4 border-b-3 border-foreground focus-within:border-cta">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Look up a word"
              aria-label="Look up a word"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-light outline-none placeholder:text-muted-foreground/80"
            />
            <span role="status" className="text-[15px] whitespace-nowrap text-muted-foreground">{query ? `${shown.length} found` : `${rows.length} terms`}</span>
          </label>
        </div>
      </div>

      <div className="on-blueprint sticky top-0 z-10 border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-7 px-4">
          <nav aria-label="Jump to" className="-ml-2 flex max-w-full overflow-x-auto">
            {jumps.map(({ id, name }) => {
              const there = groups.some((g) => g.id === id && g.rows.length);
              const look = cn("px-2 py-3 whitespace-nowrap uppercase", sort === "course" ? "normal-case" : "font-mono");
              return there ? (
                <a key={id} href={`#${anchor(id)}`} className={cn(look, "outline-offset-[-3px] hover:bg-mint hover:text-cta-foreground")}>{name}</a>
              ) : (
                <span key={id} className={cn(look, "opacity-30")}>{name}</span>
              );
            })}
          </nav>
          <div role="group" aria-label="Sort" className="flex gap-5 text-[15px]">
            {([["az", "A to Z"], ["course", "In course order"]] as const).map(([s, name]) => (
              <button key={s} type="button" aria-pressed={sort === s} onClick={() => setSort(s)} className={cn("cursor-pointer border-b-3 border-transparent pt-3 pb-2.5", sort === s && "border-cta font-semibold")}>{name}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-20">
        {groups.filter((g) => g.rows.length).map((g) => (
          <section key={g.id} id={anchor(g.id)} aria-label={g.name} className={cn("grid gap-x-10 border-foreground not-first:border-t md:grid-cols-[12.5rem_minmax(0,1fr)]", stop)}>
            <h2 className={cn("self-start pt-6 md:sticky md:top-12 md:pb-8", g.name.length <= 2 ? "font-pixel text-6xl leading-none uppercase md:pt-4 md:text-[5.25rem]" : "text-3xl leading-tight font-light tracking-tight")}>
              {g.name}
              {g.name.length > 2 && <span className="mt-1 block text-[15px] tracking-normal text-muted-foreground">{g.rows.length} {g.rows.length === 1 ? "term" : "terms"}</span>}
            </h2>
            <ul className="min-w-0 divide-y py-3">
              {g.rows.map((r) => (
                <li key={r.id} id={r.id} className={stop}>
                  <Term row={r} tile={courses.find((c) => c.id === r.course)?.tile} open={open.includes(r.id)} toggle={() => toggle(r.id)} follow={follow} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!shown.length && <p className="py-12 text-xl">No term matches “{q}”.</p>}
      </div>
    </>
  );
}

function Term({ row, tile, open, toggle, follow }: { row: Row; tile?: string; open: boolean; toggle: () => void; follow: (id: string) => void }) {
  const relations = [
    { name: "Builds on", links: row.needs, look: "border-2 border-current bg-cta-foreground px-3 py-1 text-(--tile) hover:bg-transparent hover:text-cta-foreground" },
    { name: "And before that", links: row.below, look: "mr-2 py-1 underline decoration-1 underline-offset-4 hover:decoration-3" },
    { name: "Leads to", links: row.leads, look: "border-2 border-current px-3 py-1 hover:bg-cta-foreground hover:text-(--tile)" },
  ].filter((r) => r.links.length);

  return (
    <>
      <button type="button" aria-expanded={open} onClick={toggle} className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_1.25rem] items-baseline gap-x-7 gap-y-1 py-3.5 text-left sm:grid-cols-[13rem_minmax(0,1fr)_1.25rem]">
        <span className={cn("text-xl leading-snug decoration-1 underline-offset-4 group-hover:underline", open && "font-semibold")}>{row.term}</span>
        <span className="col-span-2 row-start-2 text-muted-foreground sm:col-span-1 sm:row-start-auto">{row.def}</span>
        <span aria-hidden className="font-mono text-xl leading-none">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="on-tile -mx-4 mb-5 bg-(--tile) p-5 sm:mx-0 sm:p-7" style={{ "--tile": tile } as CSSProperties}>
          {row.example && <pre className="mb-5 overflow-x-auto bg-white/50 px-5 py-4 font-mono text-[15px] leading-relaxed">{row.example}</pre>}
          {relations.length > 0 && (
            <dl className="mb-6 grid items-baseline gap-x-4 gap-y-3 text-[15px] sm:grid-cols-[8rem_1fr]">
              {relations.map(({ name, links, look }) => (
                <div key={name} className="contents">
                  <dt>{name}</dt>
                  <dd className="flex flex-wrap gap-2 max-sm:mb-2">
                    {links.map(({ term, id }) => <a key={id} href={`#${id}`} onClick={() => follow(id)} className={look}>{term}</a>)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {/* plain <a>, not <Link>: a full load is what scrolls to the term and marks it (:target) */}
          <a href={row.href} className="inline-flex min-h-12 items-center gap-6 bg-cta-foreground px-4.5 py-2.5 leading-snug font-semibold text-(--tile) hover:bg-cta-foreground/85">
            {row.label} <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </>
  );
}
