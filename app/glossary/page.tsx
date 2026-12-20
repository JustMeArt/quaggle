import { courseName, titles } from "@/content/courses";
import { termKey, terms } from "@/lib/glossary";
import { GlossaryList } from "@/app/ui/glossary-list";

export const metadata = { title: "Glossary" };

// A to Z by letters only, so |+⟩ and |−⟩ (no letters) come first
const rows = terms
  .toSorted((a, b) => termKey(a.term).localeCompare(termKey(b.term)))
  .map(({ term, lesson, def, example, needs = [] }) => {
    const [course, page] = lesson.split("/");
    const key = termKey(term);
    return {
      term,
      def,
      example,
      needs: needs.map((n) => ({ term: n, key: termKey(n) })),
      key,
      href: `/courses/${lesson}${key ? `#term-${key}` : ""}`,
      label: `${courseName(course)} · ${page}. ${titles[course]?.[page] ?? ""}`,
    };
  });

export default function Glossary() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Glossary</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Every term the courses define, in one line, most with a small example and the terms it builds on. Each links to the spot in the lesson that introduces it.</p>
      <GlossaryList rows={rows} />
    </main>
  );
}
