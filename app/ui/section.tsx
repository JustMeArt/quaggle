import { Suspense } from "react";
import Link from "next/link";
import { courses } from "@/content/courses";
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

// IBM-style tiles: outlines of neighbours overlap in the 1px gap, a step lighter on hover
export function CourseTiles() {
  return (
    <div className="grid gap-px p-px sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(courses).map(([course, lessons]) => (
        <Link
          key={course}
          href={`/courses/${course}/${lessons[0]}`}
          className="flex min-h-36 flex-col bg-card p-4 outline outline-border transition-colors hover:bg-accent"
        >
          <span className="font-mono text-xs text-muted-foreground">course</span>
          <h3 className="mt-1 mb-2 font-semibold capitalize">{course.replaceAll("-", " ")}</h3>
          <p className="text-sm text-muted-foreground">{lessons.length} lessons</p>
          <div className="mt-auto flex items-center justify-between pt-4">
            {/* per visitor, so streamed in after the static tile */}
            <Suspense fallback={<span />}>
              <QuestionPixels course={course} />
            </Suspense>
            <span className="text-link" aria-hidden>→</span>
          </div>
        </Link>
      ))}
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
