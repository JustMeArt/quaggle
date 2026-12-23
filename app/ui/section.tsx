import { lessonAnswers, mySolved } from "@/lib/progress";

// "01  LEARNING PATHS": pixel number + mono label
export function SectionLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-baseline gap-3">
      <span className="font-pixel text-xl">{String(n).padStart(2, "0")}</span>
      <span className="font-mono text-xs font-semibold tracking-widest uppercase">{children}</span>
    </div>
  );
}

// one pixel per question, filled when solved
export async function QuestionPixels({ course }: { course: string }) {
  const ids = Object.values(await lessonAnswers(course)).flatMap(Object.keys);
  const solved = await mySolved(course);
  const done = ids.filter((id) => solved.has(id)).length;

  return (
    <span className="flex items-center gap-0.5">
      {ids.map((id) => (
        <i key={id} aria-hidden className={`size-2 border border-muted-foreground ${solved.has(id) ? "bg-foreground" : ""}`} />
      ))}
      <span className="sr-only">{done} of {ids.length} questions solved</span>
    </span>
  );
}

// ✓ after a lesson in the sidebar once all its questions are solved
export async function LessonTick({ course, page }: { course: string; page: string }) {
  const ids = Object.keys((await lessonAnswers(course))[page]);
  const solved = await mySolved(course);
  if (ids.length === 0 || !ids.every((id) => solved.has(id))) return null;
  return <span className="ml-1 text-success">✓<span className="sr-only"> done</span></span>;
}
