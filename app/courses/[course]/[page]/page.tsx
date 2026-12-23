import { type ComponentProps, type CSSProperties, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { courseName, courses, courseTile, titles } from "@/content/courses";
import { lessonAnswers } from "@/lib/progress";
import { FindWord } from "@/app/ui/find-word";
import { Question } from "@/app/ui/question";
import { Gate, MyGate } from "@/app/ui/section";

type Params = Promise<{ course: string; page: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { course, page } = await params;
  return { title: `${titles[course]?.[page] ?? `Lesson ${page}`} · ${courseName(course)}` };
}

// Don't await params here: URL data outside <Suspense> ties the prefetched shell
// to one link, so navigation between lessons can't be instant.
export default function Page({ params }: { params: Params }) {
  return (
    <main>
      {/* tall placeholder so the footer doesn't jump up and back while the lesson loads */}
      <Suspense fallback={<p className="mx-auto min-h-screen max-w-6xl px-4 py-12 font-mono text-sm text-muted-foreground">Loading lesson…</p>}>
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
  const ids = Object.keys((await lessonAnswers(course))[page]);
  const asks = `${ids.length} question${ids.length === 1 ? "" : "s"} at the end`;

  // the course's wire, every lesson a gate on it
  const gate = (l: string, j: number) => (
    <Suspense fallback={<Gate n={j + 1} here={j === i} />}>
      <MyGate course={course} page={l} n={j + 1} here={j === i} />
    </Suspense>
  );

  return (
    <div style={{ "--tile": courseTile(course) } as CSSProperties}>
      <section className="on-tile bg-(--tile)">
        <div className="mx-auto max-w-6xl px-4 pt-7">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase">
            <Link href="/courses" className="underline underline-offset-4">Courses</Link> / {courseName(course)}
          </p>
          <div className="grid items-end gap-x-14 gap-y-6 py-7 sm:grid-cols-[1fr_auto] md:pt-11 md:pb-14">
            <div>
              <h1 className="max-w-[17ch] text-[clamp(2.25rem,5vw,4rem)] leading-[1.12] font-light tracking-tight text-balance">{titles[course][page]}</h1>
              <p className="mt-4">Lesson {i + 1} of {lessons.length}{ids.length > 0 && `, ${asks}`}</p>
            </div>
            <p aria-hidden className="-order-1 font-pixel text-8xl leading-[.72] tracking-[-.08em] sm:order-none sm:text-[clamp(7rem,18vw,14rem)]">{String(i + 1).padStart(2, "0")}</p>
          </div>
          {/* narrow screens: the wire runs along the bottom of the band, numbers only */}
          <nav aria-label="Lessons" className="overflow-x-auto md:hidden" style={{ "--gate": "var(--tile)" } as CSSProperties}>
            <ol className="relative flex min-w-max justify-between px-1.5 pt-1.5 pb-5 before:absolute before:inset-x-0 before:top-[21px] before:h-0.5 before:bg-foreground sm:before:top-[25px]">
              {lessons.map((l, j) => (
                <li key={l} className="relative">
                  <Link href={`/courses/${course}/${l}`} aria-label={`Lesson ${j + 1}: ${titles[course][l]}`} aria-current={j === i ? "page" : undefined}>{gate(l, j)}</Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl px-4 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-x-10 lg:gap-x-16">
        <nav aria-label="Lessons" className="relative hidden before:absolute before:inset-y-0 before:left-[19px] before:w-0.5 before:bg-foreground md:block" style={{ "--gate": "var(--background)" } as CSSProperties}>
          {/* sticky inside the full-height nav, so the wire still runs down the page */}
          <ol className="sticky top-0 space-y-3 py-11">
            {lessons.map((l, j) => (
              <li key={l}>
                <Link
                  href={`/courses/${course}/${l}`}
                  aria-current={j === i ? "page" : undefined}
                  className={cn("relative grid grid-cols-[2.5rem_1fr] items-center gap-3.5 text-[15px] leading-tight decoration-1 underline-offset-4 hover:underline", j === i ? "font-semibold" : "text-muted-foreground")}
                >
                  {gate(l, j)}
                  <span>{titles[course][l]}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        {/* min-w-0: a grid column won't shrink below its widest code block otherwise, so phones scroll sideways
            max-w-2xl: the reading column, same as articles; text, widgets and code all end at its edge */}
        <article id="lesson" className="max-w-2xl min-w-0 pt-9 pb-18 text-[1.0625rem] md:pt-13 [&>p:first-child]:mt-0 [&>p:first-child]:text-xl">
          <Content components={{ Question: (q: ComponentProps<typeof Question>) => <Question {...q} n={ids.indexOf(q.id) + 1} of={ids.length} /> }} />
        </article>
        <FindWord within="lesson" />
      </div>

      <section className="on-blueprint">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-12 gap-y-6 px-4 py-13">
          <div>
            <p className="text-muted-foreground">{next ? `Next, lesson ${i + 2}` : `That was the last lesson of ${courseName(course)}`}</p>
            <p className="text-[clamp(1.75rem,3.8vw,2.875rem)] leading-[1.12] font-light tracking-tight text-balance">{next ? titles[course][next] : "Get your certificate"}</p>
            {prev && <Link href={`/courses/${course}/${prev}`} className="mt-4 inline-block text-[15px] underline underline-offset-4">← {titles[course][prev]}</Link>}
          </div>
          <Link href={next ? `/courses/${course}/${next}` : `/courses/${course}/certificate`} className={cn(buttonVariants({ variant: "cta" }), "h-13 gap-7 px-5 text-base")}>
            {next ? "Keep going" : "Certificate"} <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((page) => ({ course, page })),
  );
}
