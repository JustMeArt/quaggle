import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courseName, courses, titles } from "@/content/courses";
import { LessonTick } from "@/app/ui/section";

type Params = Promise<{ course: string; page: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { course, page } = await params;
  return { title: `${titles[course]?.[page] ?? `Lesson ${page}`} · ${courseName(course)}` };
}

// Don't await params here: URL data outside <Suspense> ties the prefetched shell
// to one link, so navigation between lessons can't be instant.
export default function Page({ params }: { params: Params }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* tall placeholder so the footer doesn't jump up and back while the lesson loads */}
      <Suspense fallback={<p className="min-h-screen font-mono text-sm text-muted-foreground">Loading lesson…</p>}>
        <Lesson params={params} />
      </Suspense>
    </main>
  );
}

async function Lesson({ params }: { params: Params }) {
  const { course, page } = await params;

  // also stops paths like ../../secret from reaching the import below
  if (!courses[course]?.includes(page)) {
    notFound();
  }

  const { default: Content } = await import(`@/content/${course}/${page}.mdx`);
  const lessons = courses[course];
  const i = lessons.indexOf(page);
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  const link = cn(buttonVariants({ variant: "outline" }), "h-11 min-w-0 max-w-[calc(50%-0.5rem)] border-input px-4");

  return (
    <>
      <p className="mb-5 font-mono text-xs font-semibold tracking-widest uppercase">
        <Link href="/courses" className="underline underline-offset-4">Courses</Link> / {courseName(course)} / Lesson {i + 1} of {lessons.length}
      </p>
      <div className="grid gap-8 border-t border-foreground pt-6 md:grid-cols-[17rem_1fr]">
        <nav aria-label="Lessons" className="hidden md:block md:border-r md:border-border">
          {/* sticky inside the full-height nav, so the border still runs down the page */}
          <ol className="sticky top-8 space-y-1 pr-4 text-muted-foreground">
            {lessons.map((l, j) => (
              <li key={l}>
                <Link
                  href={`/courses/${course}/${l}`}
                  aria-current={j === i ? "page" : undefined}
                  className={j === i ? "flex gap-2 bg-highlight px-1.5 py-1 text-highlight-foreground" : "flex gap-2 px-1.5 py-1 hover:text-foreground"}
                >
                  <span className="font-mono">{j + 1}</span>
                  <span>
                    {titles[course][l]}
                    <Suspense fallback={null}>
                      <LessonTick course={course} page={l} />
                    </Suspense>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        {/* min-w-0: a grid column won't shrink below its widest code block otherwise, so phones scroll sideways
            max-w-2xl: the reading column, same as articles; fits the widest widget (Bloch sphere with phase) */}
        <div className="min-w-0 max-w-2xl">
          <Content />
          <nav className="mt-12 flex justify-between gap-4 border-t border-border pt-6">
            {prev ? <Link href={`/courses/${course}/${prev}`} className={link}>← <span className="truncate">{titles[course][prev]}</span></Link> : <span />}
            {next ? (
              <Link href={`/courses/${course}/${next}`} className={buttonVariants({ className: "h-11 min-w-0 max-w-[calc(50%-0.5rem)] justify-between gap-3 px-4 sm:min-w-44" })}><span className="truncate">{titles[course][next]}</span> <span aria-hidden>→</span></Link>
            ) : (
              <Link href={`/courses/${course}/certificate`} className={buttonVariants({ className: "h-11 min-w-44 justify-between px-4" })}>Certificate <span aria-hidden>→</span></Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((page) => ({ course, page })),
  );
}
