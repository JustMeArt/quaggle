import { courseName, courses, courseTile, titles } from "@/content/courses";
import { below, termId, termKey, terms } from "@/lib/glossary";
import { GlossaryList } from "@/app/ui/glossary-list";

export const metadata = { title: "Glossary" };

const links = (names: string[]) => names.map((term) => ({ term, id: termId(term) }));

const rows = terms.map(({ term, lesson, def, example, needs = [] }) => {
  const [course, page] = lesson.split("/");
  const key = termKey(term);
  return {
    term,
    id: termId(term),
    letter: key[0] ?? "|⟩",
    course,
    def,
    example,
    needs: links(needs),
    below: links(below(term)),
    leads: links(terms.filter((t) => t.needs?.includes(term)).map((t) => t.term)),
    href: `/courses/${lesson}${key ? `#term-${key}` : ""}`,
    label: `${courseName(course)}, lesson ${page}: ${titles[course]?.[page] ?? ""}`,
  };
});

export default function Glossary() {
  return (
    <main>
      <GlossaryList rows={rows} courses={Object.keys(courses).map((id) => ({ id, name: courseName(id), tile: courseTile(id) }))} />
    </main>
  );
}
