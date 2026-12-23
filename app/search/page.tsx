import { type CSSProperties, type ReactNode, Suspense } from "react";
import Form from "next/form";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { courses } from "@/content/courses";
import { icons } from "@/lib/resources";
import { groups, type Hit, search } from "@/lib/search";
import { cn } from "@/lib/utils";

export const metadata = { title: "Search" };

const chip = "border border-muted-foreground px-3 py-1.5 hover:bg-accent";
const url = (q: string, show?: string) => `/search?${new URLSearchParams({ q, ...(show && { show }) })}`;

export default function Search({ searchParams }: PageProps<"/search">) {
  return (
    <main>
      {/* the query is per request; until it's there, the same opening without one */}
      <Suspense fallback={<Opening query="" label="Search" />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q, show } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const hits = search(query);
  const found = groups.map((g) => [g, hits.filter((h) => h.group === g).length] as const).filter(([, n]) => n);
  const only = found.find(([g]) => g === show)?.[0]; // anything else in the URL shows everything
  const [best, ...rest] = only ? hits.filter((h) => h.group === only) : hits;

  return (
    <>
      <Opening query={query} label={query ? `${hits.length} ${hits.length === 1 ? "result" : "results"} for` : "Search"} focus={!query}>
        {best ? (
          <nav aria-label="Show only" className="flex flex-wrap gap-2">
            {[["Everything", hits.length] as const, ...found].map(([name, n]) => {
              const on = name === (only ?? "Everything");
              return (
                <Link key={name} href={url(query, name === "Everything" ? undefined : name)} scroll={false} aria-current={on ? "true" : undefined} className={cn(chip, on && "border-mint bg-mint text-cta-foreground hover:bg-mint")}>
                  {name} <small className="ml-0.5 text-sm">{n}</small>
                </Link>
              );
            })}
          </nav>
        ) : (
          <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
            Try {["superposition", "CNOT", "phase", "install"].map((t) => <Link key={t} href={url(t)} className={cn(chip, "text-foreground")}>{t}</Link>)}
          </p>
        )}
      </Opening>

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-20">
        {best ? (
          <>
            <Best hit={best} query={query} />
            <ul className="mt-7 divide-y border-y empty:hidden">{rest.map((h) => <Row key={h.href + h.title} hit={h} query={query} />)}</ul>
          </>
        ) : query ? (
          <div className="py-6">
            <h2 className="text-[clamp(1.75rem,4vw,2.9rem)] leading-[1.12] font-light tracking-tight wrap-anywhere">Nothing for “{query}”.</h2>
            <p className="mt-3 mb-6 text-muted-foreground">Try one shorter word, or look through every term in the glossary.</p>
            <Link href="/glossary" className={cn(buttonVariants({ variant: "cta" }), "h-13 gap-7 px-5 text-base")}>Open the glossary <span aria-hidden>→</span></Link>
          </div>
        ) : (
          <ul className="grid gap-2 md:grid-cols-3">
            {[
              ["/glossary", "Glossary", "Every term in the courses, one line each.", "bg-mint"],
              ["/courses", "Courses", `${Object.values(courses).flat().length} lessons, from a bit to an algorithm.`, "bg-coral"],
              ["/resources", "Resources", "Good things to watch, read and do elsewhere.", "bg-pale"],
            ].map(([href, name, text, tile]) => (
              <li key={href}>
                <Link href={href} className={cn("on-tile group flex min-h-32 flex-col justify-between p-5 md:min-h-48", tile)}>
                  <span>
                    <span className="block text-3xl font-light tracking-tight decoration-1 underline-offset-4 group-hover:underline">{name}</span>
                    <span className="mt-1.5 block">{text}</span>
                  </span>
                  <span aria-hidden className="self-end text-2xl leading-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function Opening({ query, label, focus, children }: { query: string; label: string; focus?: boolean; children?: ReactNode }) {
  return (
    <section className="on-blueprint">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-11">
        <h1 className="text-lg text-muted-foreground">{label}{query && <span className="sr-only"> {query}</span>}</h1>
        <Form action="/search" role="search" className="mt-1.5 mb-5.5 flex items-center gap-4 border-b-3 border-mint focus-within:border-cta">
          {/* key: a search from the header must replace what was typed here */}
          <input
            key={query}
            type="search"
            name="q"
            defaultValue={query}
            placeholder="What are you looking for?"
            aria-label="Search the site"
            autoComplete="off"
            autoFocus={focus}
            className="min-w-0 flex-1 bg-transparent pt-1 pb-2.5 text-[clamp(1.6rem,6.4vw,4.75rem)] leading-tight font-light tracking-[-.03em] outline-none placeholder:text-muted-foreground/60 [&::-webkit-search-cancel-button]:hidden"
          />
          <button aria-label="Search" className={cn(buttonVariants({ variant: "cta" }), "h-13 gap-7 px-4.5 text-base")}>
            <span className="hidden sm:inline">Search</span> <span aria-hidden>→</span>
          </button>
        </Form>
        <div className="min-h-9">{children}</div>
      </div>
    </section>
  );
}

const arrow = (h: Hit) => (h.href.startsWith("http") ? "↗" : "→");
const tile = (h: Hit) => ({ "--tile": h.tile }) as CSSProperties;

// lesson number, term's first letter, or an icon
function Badge({ hit, className }: { hit: Hit; className: string }) {
  const Icon = icons[hit.badge as keyof typeof icons];
  return Icon ? <Icon className={className} /> : hit.badge;
}

// hits are plain <a>: glossary hits jump to #term, lessons to the word (#find=), resources leave the site
const onTile = "bg-cta-foreground text-(--tile)"; // mint would vanish on a mint tile
function Best({ hit, query }: { hit: Hit; query: string }) {
  return (
    <a href={hit.href} style={tile(hit)} className="on-tile group grid grid-cols-[1fr_auto] gap-x-8 gap-y-4 bg-(--tile) p-5 sm:p-8 md:grid-cols-[auto_1fr_auto]">
      <span aria-hidden className="col-span-full min-w-[1em] font-pixel text-[clamp(4.4rem,11vw,8.25rem)] leading-none uppercase md:col-span-1">
        <Badge hit={hit} className="size-[1em] stroke-1" />
      </span>
      <div className="min-w-0">
        <span className="text-[15px]">{hit.where}</span>
        <h2 className="text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.12] font-light tracking-tight text-balance decoration-1 underline-offset-4 group-hover:underline"><Marked text={hit.title} query={query} look={onTile} /></h2>
        <p className="mt-2.5 max-w-[52ch] text-lg leading-normal wrap-anywhere"><Marked text={hit.text} query={query} look={onTile} /></p>
      </div>
      <span aria-hidden className="text-3xl leading-tight">{arrow(hit)}</span>
    </a>
  );
}

function Row({ hit, query }: { hit: Hit; query: string }) {
  return (
    <li>
      <a href={hit.href} className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] gap-x-3.5 py-4.5 sm:grid-cols-[3.25rem_minmax(0,1fr)_auto] sm:gap-x-5">
        <span aria-hidden style={tile(hit)} className={cn("grid aspect-square place-items-center self-start text-xl uppercase", hit.group === "Glossary" ? "bg-blueprint font-pixel text-mint" : "bg-(--tile) font-mono text-cta-foreground")}>
          <Badge hit={hit} className="size-6 stroke-[1.75]" />
        </span>
        <div>
          <span className="text-[15px] text-muted-foreground">{hit.where}</span>
          <h2 className="text-lg leading-snug decoration-1 underline-offset-4 group-hover:underline sm:text-[1.375rem]"><Marked text={hit.title} query={query} /></h2>
          <p className="mt-1 max-w-[66ch] text-muted-foreground wrap-anywhere"><Marked text={hit.text} query={query} /></p>
        </div>
        <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">{arrow(hit)}</span>
      </a>
    </li>
  );
}

// the searched words, marked. split() with a (group) keeps the matches, at the odd places
function Marked({ text, query, look = "bg-highlight text-highlight-foreground" }: { text: string; query: string; look?: string }) {
  const words = query.split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${words.join("|")})`, "i")).map((part, i) => (i % 2 ? <mark key={i} className={cn("px-[.1em]", look)}>{part}</mark> : part));
}
