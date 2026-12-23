"use client";

import { useState } from "react";
import { icons, levels } from "@/lib/resources";
import { cn } from "@/lib/utils";

type Kind = keyof typeof icons;

const kinds: { kind: Kind; name: string; tile: string; pressed: string }[] = [
  { kind: "watch", name: "Watch", tile: "bg-mint", pressed: "aria-pressed:bg-mint" },
  { kind: "read", name: "Read", tile: "bg-pale inset-ring inset-ring-border dark:inset-ring-0", pressed: "aria-pressed:bg-pale" },
  { kind: "do", name: "Do", tile: "bg-coral", pressed: "aria-pressed:bg-coral" },
];
const all = levels.flatMap((l) => l.links);

// The whole resources page (design/mockup/resources.html): a wall of tiles per level, coloured by what you do with the link.
// The big buttons show one kind only; a second click shows everything again.
export function ResourceWall() {
  const [only, setOnly] = useState<Kind | null>(null);

  return (
    <>
      <div className="on-blueprint">
        <div className="mx-auto grid max-w-6xl items-end gap-x-8 gap-y-7 lg:gap-x-18 px-4 pt-11 pb-11 md:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.12] font-light tracking-tight">Resources</h1>
            <p className="mt-3 max-w-[38ch] text-muted-foreground">{all.length} good things outside Quaggle, picked by hand, easiest first.</p>
          </div>
          <div role="group" aria-label="Show only" className="grid grid-cols-3 gap-2">
            {kinds.map(({ kind, name, pressed }) => {
              const Icon = icons[kind];
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={only === kind}
                  onClick={() => setOnly(only === kind ? null : kind)}
                  className={cn("grid cursor-pointer gap-4 border border-muted-foreground p-3 text-left text-xl leading-tight not-aria-pressed:hover:bg-accent aria-pressed:border-transparent aria-pressed:text-cta-foreground sm:gap-5 sm:p-4 sm:text-[22px]", pressed)}
                >
                  <Icon className="size-8.5" strokeWidth={1.6} aria-hidden />
                  <span className="flex items-baseline justify-between">
                    {name} <span className="font-mono text-[15px]">{all.filter((r) => r.kind === kind).length}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-18 px-4 pt-14 pb-24">
        {levels.map(({ title, when, links }, i) => {
          const shown = links.filter((r) => !only || r.kind === only);
          if (!shown.length) return null;
          return (
            <section key={title}>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="font-pixel text-[40px] leading-none">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-light tracking-tight">{title}</h2>
                <p className="text-muted-foreground">{when}</p>
              </div>
              <ul className="grid gap-2 md:grid-cols-6">
                {shown.map(({ kind, href, label, note }, j) => {
                  const { name, tile } = kinds.find((k) => k.kind === kind)!;
                  const Icon = icons[kind];
                  // six columns, three small tiles a row: a big first tile and two halves at the end fill the gaps
                  const n = shown.length;
                  const big = j === 0 && n % 3 !== 0;
                  const half = n > 1 && n % 3 === 1 && j >= n - 2;
                  return (
                    <li key={href} className={cn("grid", big ? "md:col-span-4" : half ? "md:col-span-3" : "md:col-span-2")}>
                      <a href={href} className={cn("on-tile group flex flex-col p-5 md:min-h-62", tile)}>
                        <span className="flex items-start justify-between">
                          <Icon className={big ? "size-19" : "size-9.5"} strokeWidth={big ? 1.1 : 1.5} aria-hidden />
                          <span aria-hidden className="text-[26px] leading-none transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none">↗</span>
                        </span>
                        <h3 className={cn("mt-auto pt-7 tracking-tight text-balance decoration-1 underline-offset-5 group-hover:underline", big ? "text-[clamp(1.75rem,3.4vw,2.625rem)] leading-[1.14] font-light" : "text-2xl leading-[1.14]")}>{label}</h3>
                        <p className="mt-2 leading-normal">{note}</p>
                        <p className="mt-3 font-mono text-[13px]">{name}, {new URL(href).host.replace("www.", "")}</p>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
