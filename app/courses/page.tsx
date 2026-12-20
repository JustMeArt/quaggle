import { Suspense } from "react";
import Link from "next/link";
import { QuestionPixels } from "@/app/ui/section";
import { courseInfo, courseName, courses, titles, upcoming } from "@/content/courses";

export const metadata = { title: "Courses" };

const tile = "flex min-h-72 flex-col bg-card p-6 outline outline-border";
const tag = "font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase";

// IBM-style tiles like the home page, with what each course is and what you need; the whole tile opens lesson 1
export default function Courses() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Courses</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Each course builds on the one before. New here? Start with Intro.</p>
      <div className="grid gap-px p-px sm:grid-cols-2">
        {Object.entries(courses).map(([course, lessons], i) => {
          const info = courseInfo[course];
          return (
            <Link key={course} href={`/courses/${course}/${lessons[0]}`} className={`${tile} group transition-colors hover:bg-accent`}>
              <p className={tag}>
                <span className="font-pixel text-base text-foreground">{String(i + 1).padStart(2, "0")}</span> {info?.category}
              </p>
              <h2 className="mt-3 mb-1 text-3xl font-light">{courseName(course)}</h2>
              <p className="mb-4 text-sm text-muted-foreground">{lessons.length} lessons</p>
              {info && <p className="mb-3 leading-relaxed">{info.about}</p>}
              {info && <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">You need:</span> {info.needs}</p>}
              <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                {/* per visitor, so streamed in after the static tile */}
                <Suspense fallback={<span />}>
                  <QuestionPixels course={course} />
                </Suspense>
                <span className="truncate text-sm text-link group-hover:underline">1. {titles[course][lessons[0]]} <span aria-hidden>→</span></span>
              </div>
            </Link>
          );
        })}
        {upcoming.map(({ name, category, about }) => (
          <div key={name} className={`${tile} text-muted-foreground`}>
            <p className={tag}>Coming later · {category}</p>
            <h2 className="mt-3 mb-4 text-3xl font-light">{name}</h2>
            <p className="leading-relaxed">{about}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
