import Link from "next/link";
import { terms } from "@/lib/glossary";

export const metadata = { title: "Glossary" };

// A to Z by letters only, so |+⟩ and |−⟩ (no letters) come first
const key = (term: string) => term.replace(/[^a-z]/gi, "").toLowerCase();
const sorted = terms.toSorted((a, b) => key(a.term).localeCompare(key(b.term)));

export default function Glossary() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Glossary</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Every term the courses define, in one line. Each links to the lesson that introduces it.</p>
      <dl className="divide-y divide-border border-t border-foreground">
        {sorted.map(({ term, lesson, def }) => (
          <div key={term} id={key(term) || undefined} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr_auto] sm:gap-6">
            <dt className="font-semibold">{term}</dt>
            <dd className="text-muted-foreground">{def}</dd>
            <dd>
              <Link href={`/courses/${lesson}`} className="font-mono text-xs text-link hover:underline">
                {lesson.replace("/", " · ")} <span aria-hidden>→</span>
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
