import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { courses } from "@/content/courses";
import { LessonTick, SectionLabel } from "@/app/ui/section";

type Params = Promise<{ course: string; page: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { course, page } = await params;
  const name = course.replaceAll("-", " ");
  return { title: `${name[0].toUpperCase()}${name.slice(1)} · Lesson ${page}` };
}

// Don't await params here: URL data outside <Suspense> ties the prefetched shell
// to one link, so navigation between lessons can't be instant.
export default function Page({ params }: { params: Params }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Suspense fallback={<p>Loading lesson…</p>}>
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
  const link = buttonVariants({ variant: "outline", className: "h-11 border-input px-4" });

  return (
    <>
      <SectionLabel n={i + 1}>
        <Link href="/courses" className="underline underline-offset-4">Courses</Link> / {course} / lesson {i + 1} of {lessons.length}
      </SectionLabel>
      <div className="grid gap-8 border-t border-foreground pt-6 md:grid-cols-[10rem_1fr]">
        <nav className="hidden font-mono text-sm leading-loose text-muted-foreground md:block md:border-r md:border-border">
          {lessons.map((l, j) => (
            <Link
              key={l}
              href={`/courses/${course}/${l}`}
              className={j === i ? "block w-fit bg-highlight px-1 text-highlight-foreground" : "block px-1 hover:text-foreground"}
            >
              Lesson {j + 1}
              <Suspense fallback={null}>
                <LessonTick course={course} page={l} />
              </Suspense>
            </Link>
          ))}
        </nav>
        {/* min-w-0: a grid column won't shrink below its widest code block otherwise, so phones scroll sideways
            max-w-2xl: the reading column, same as articles; fits the widest widget (Bloch sphere with phase) */}
        <div className="min-w-0 max-w-2xl">
          <Content />
          <nav className="mt-12 flex justify-between gap-4 border-t border-border pt-6">
            {prev ? <Link href={`/courses/${course}/${prev}`} className={link}>← Lesson {i}</Link> : <span />}
            {next ? (
              <Link href={`/courses/${course}/${next}`} className={buttonVariants({ className: "h-11 min-w-44 justify-between px-4" })}>Lesson {i + 2} <span aria-hidden>→</span></Link>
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
