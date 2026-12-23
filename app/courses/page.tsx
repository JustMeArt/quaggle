import { Suspense } from "react";
import Link from "next/link";
import { QuestionPixels } from "@/app/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courseInfo, courseName, courses, upcoming } from "@/content/courses";

export const metadata = { title: "Courses" };

const tag = "font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase";
const all = Object.entries(courses);
const featured = all.filter(([course]) => courseInfo[course]?.headline);

// IBM learning page layout: two big featured tiles (headline | course info), then every course as a small tile
export default function Courses() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Courses</h1>
      <p className="mb-12 max-w-2xl text-muted-foreground">Each course builds on the one before. New here? Start with Intro.</p>

      <h2 className="mb-5 text-xl">Start here</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {featured.map(([course, lessons]) => {
          const info = courseInfo[course];
          return (
            <div key={course} className="grid outline outline-border sm:grid-cols-2">
              <div className="flex flex-col bg-card p-5 sm:min-h-80">
                <h3 className="text-3xl leading-tight font-light">{info.headline}</h3>
                <p className="mt-8 text-xs text-muted-foreground">Course:</p>
                <p>{courseName(course)}</p>
                <p className="text-muted-foreground">{lessons.length} lessons</p>
                <Link href={`/courses/${course}/${lessons[0]}`} className={cn(buttonVariants({ variant: "outline" }), "mt-6 h-11 self-start border-input px-4 sm:mt-auto")}>
                  Start this course
                </Link>
              </div>
              {/* where IBM has a photo: what the course is */}
              <div className="flex flex-col bg-muted p-5 text-sm">
                <p className={tag}>{info.category}</p>
                <p className="mt-3 mb-3 leading-relaxed">{info.about}</p>
                <p className="text-muted-foreground"><span className="font-semibold text-foreground">You need:</span> {info.needs}</p>
                <div className="mt-auto pt-6">
                  {/* per visitor, so streamed in after the static tile */}
                  <Suspense fallback={<span />}>
                    <QuestionPixels course={course} />
                  </Suspense>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_3fr]">
        <div>
          <h2 className="mb-3 text-xl">All courses</h2>
          <p className="text-muted-foreground">In order: each one builds on the ones before it.</p>
        </div>
        <div className="grid gap-px p-px sm:grid-cols-2 lg:grid-cols-3">
          {all.map(([course, lessons]) => (
            <Link key={course} href={`/courses/${course}/${lessons[0]}`} className="group flex min-h-24 flex-col bg-card p-4 outline outline-border transition-colors hover:bg-accent">
              <p className={tag}>{courseInfo[course]?.category ?? "Course"}</p>
              <span className="mt-auto flex items-end justify-between gap-4 pt-3">
                <span>{courseName(course)}<span className="block text-sm text-muted-foreground">{lessons.length} lessons</span></span>
                <span className="text-link" aria-hidden>→</span>
              </span>
            </Link>
          ))}
          {upcoming.map(({ name, category }) => (
            <div key={name} className="flex min-h-24 flex-col bg-card p-4 text-muted-foreground outline outline-border">
              <p className={tag}>Coming later · {category}</p>
              <span className="mt-auto pt-3">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
