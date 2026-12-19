import Link from "next/link";
import { courses } from "@/content/courses";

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
          <h3 className="mt-1 mb-2 font-semibold capitalize">{course}</h3>
          <p className="text-sm text-muted-foreground">{lessons.length} lessons</p>
          <div className="mt-auto flex items-center justify-between pt-4">
            {/* one pixel per lesson; fills in once progress is saved (step 5+) */}
            <span className="flex gap-0.5" aria-hidden>
              {lessons.map((l) => <i key={l} className="size-2 border border-muted-foreground" />)}
            </span>
            <span className="text-link" aria-hidden>→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
