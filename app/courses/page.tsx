import Link from "next/link";
import { courses } from "@/content/courses";

export default function Courses() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-heading text-3xl sm:text-5xl">Courses</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {Object.entries(courses).map(([course, lessons]) => (
          <div key={course} className="border border-border">
            <div className="border-b border-border bg-primary px-3 py-1 font-mono text-xs tracking-widest text-primary-foreground uppercase">
              {course}
            </div>
            <ul className="-space-y-px p-4">
              {lessons.map((page, i) => (
                <li key={page}>
                  <Link
                    href={`/courses/${course}/${page}`}
                    className="flex justify-between border border-input px-3 py-2 hover:bg-accent hover:text-accent-foreground"
                  >
                    <span>Lesson {i + 1}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}
