import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { courseInfo, courseName, courses, titles, upcoming } from "@/content/courses";

export const metadata = { title: "Courses" };

const row = "grid gap-4 border-b border-border py-8 md:grid-cols-[1fr_1.4fr] md:gap-10";
const tag = "font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase";

// one row per course, stacked: name and progress on the left, what it is and what you need on the right
export default function Courses() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Courses</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Each course builds on the one before. New here? Start with Intro.</p>
      <div className="border-t border-foreground">
        {Object.entries(courses).map(([course, lessons], i) => {
          const info = courseInfo[course];
          return (
            <section key={course} className={row}>
              <div>
                <p className={tag}>
                  <span className="font-pixel text-base">{String(i + 1).padStart(2, "0")}</span> {info?.category}
                </p>
                <h2 className="mt-2 mb-1 text-2xl font-light">{courseName(course)}</h2>
                <p className="text-sm text-muted-foreground">{lessons.length} lessons</p>
              </div>
              <div>
                {info && <p className="mb-3 leading-relaxed">{info.about}</p>}
                {info && <p className="mb-5 text-sm text-muted-foreground"><span className="font-semibold text-foreground">You need:</span> {info.needs}</p>}
                <Link href={`/courses/${course}/${lessons[0]}`} className={buttonVariants({ variant: i === 0 ? "highlight" : "default", className: "h-11 min-w-0 max-w-full justify-between gap-3 px-4" })}>
                  <span className="truncate">1. {titles[course][lessons[0]]}</span> <span aria-hidden>→</span>
                </Link>
              </div>
            </section>
          );
        })}
        {upcoming.map(({ name, category, about }) => (
          <section key={name} className={`${row} text-muted-foreground`}>
            <div>
              <p className={tag}>Coming later · {category}</p>
              <h2 className="mt-2 text-2xl font-light">{name}</h2>
            </div>
            <p className="leading-relaxed">{about}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
