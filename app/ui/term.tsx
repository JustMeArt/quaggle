"use client";

import { createContext, useContext, useState, type ComponentProps, type ReactNode } from "react";
import { termKey, terms } from "@/lib/glossary";
import { courseName } from "@/lib/utils";

const byName = new Map(terms.map((t) => [t.term, t]));
const Open = createContext<{ open?: string; toggle: (name: string) => void } | null>(null);

// Lesson <p> and <li>: remembers which yellow term inside it was clicked and shows its box right under it.
// trail = the terms clicked through via "builds on", so "←" can go back up.
export function Para({ li, ...props }: ComponentProps<"p"> & { li?: boolean }) {
  const [trail, setTrail] = useState<string[]>([]);
  const open = trail[0];
  const toggle = (name: string) => setTrail(open === name ? [] : [name]);
  const box = trail.length > 0 && <Explain trail={trail} setTrail={setTrail} />;
  return (
    <Open.Provider value={{ open, toggle }}>
      {li ? <li {...(props as ComponentProps<"li">)}>{props.children}{box}</li> : <><p {...props} />{box}</>}
    </Open.Provider>
  );
}

// a yellow glossary term; a button when it sits in a paragraph or list item, plain yellow elsewhere (tables, headings)
export function Term({ name, id, className, children }: { name: string; id: string; className: string; children: ReactNode }) {
  const ctx = useContext(Open);
  return (
    <strong id={id} className={className}>
      {ctx ? (
        <button type="button" aria-expanded={ctx.open === name} onClick={() => ctx.toggle(name)} className="cursor-pointer decoration-dotted underline-offset-4 hover:underline">
          {children}
        </button>
      ) : children}
    </strong>
  );
}

function Explain({ trail, setTrail }: { trail: string[]; setTrail: (t: string[]) => void }) {
  const t = byName.get(trail.at(-1)!)!;
  const [course, page] = t.lesson.split("/");
  const key = termKey(t.term);
  const link = "cursor-pointer underline underline-offset-4 hover:text-link";
  return (
    <span role="region" aria-label={t.term} className="my-4 block border-l-3 border-highlight bg-card p-4 text-sm text-foreground">
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-semibold">{t.term}</span>
        <button type="button" aria-label="Close" onClick={() => setTrail([])} className="cursor-pointer px-1 text-muted-foreground hover:text-foreground">✕</button>
      </span>
      <span className="mt-1 block">{t.def}</span>
      {t.example && <span className="mt-3 block overflow-x-auto bg-muted p-3 font-mono whitespace-pre">{t.example}</span>}
      {t.needs?.length ? (
        <span className="mt-3 block">
          Builds on:{" "}
          {t.needs.map((n, i) => (
            <span key={n}>
              {i > 0 && " · "}
              <button type="button" onClick={() => setTrail([...trail, n])} className={link}>{n}</button>
            </span>
          ))}
        </span>
      ) : null}
      <span className="mt-3 flex flex-wrap justify-between gap-2 text-muted-foreground">
        {trail.length > 1 ? <button type="button" onClick={() => setTrail(trail.slice(0, -1))} className={link}>← {trail.at(-2)}</button> : <span />}
        <a href={`/courses/${t.lesson}${key ? `#term-${key}` : ""}`} className={link}>Introduced in {courseName(course)} · Lesson {page} →</a>
      </span>
    </span>
  );
}
