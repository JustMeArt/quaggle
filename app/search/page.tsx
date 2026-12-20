import { Suspense } from "react";
import Form from "next/form";
import { buttonVariants } from "@/components/ui/button";
import { search } from "@/lib/search";

export const metadata = { title: "Search" };

export default function Search({ searchParams }: PageProps<"/search">) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-10 text-4xl font-light sm:text-5xl">Search</h1>
      {/* the query is per request, so only the results wait for it */}
      <Suspense
        fallback={
          <p className="font-mono text-sm text-muted-foreground">Searching…</p>
        }
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Results({
  searchParams,
}: Pick<PageProps<"/search">, "searchParams">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const hits = search(query);

  return (
    <>
      <Form action="/search" role="search" className="mb-8 flex max-w-xl gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Lessons, terms, articles, resources"
          aria-label="Search the site"
          autoFocus={!query}
          className="h-11 min-w-0 flex-1 border border-input bg-transparent px-3"
        />
        <button className={buttonVariants({ className: "h-11 px-5" })}>
          Search
        </button>
      </Form>
      {!query ? null : (
        <>
          <p className="mb-6 font-mono text-xs font-semibold tracking-widest uppercase">
            {hits.length} {hits.length === 1 ? "result" : "results"} for “
            {query}”
          </p>
          <ul className="divide-y divide-border border-t border-foreground">
            {hits.map(({ kind, title, href, text }) => (
              <li key={href + title} className="py-4">
                <p className="font-mono text-xs text-muted-foreground">
                  {kind}
                </p>
                {/* plain <a>: glossary hits jump to #term, external resources leave the site */}
                <a href={href} className="font-semibold hover:underline">
                  {title}{" "}
                  {href.startsWith("http") && <span aria-hidden>↗</span>}
                </a>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
