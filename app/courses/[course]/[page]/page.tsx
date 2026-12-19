import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { courses } from "@/content/courses";


type Params = Promise<{ course: string; page: string }>;

// Don't await params here: URL data outside <Suspense> ties the prefetched shell
// to one link, so navigation between lessons can't be instant.
export default function Page({ params }: { params: Params }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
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
  const link = buttonVariants({ variant: "outline", className: "font-mono tracking-widest uppercase" });

  return (
    <>
      <p className="mb-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <Link href="/courses" className="underline underline-offset-4">Courses</Link> / {course} / lesson {i + 1} of {lessons.length}
      </p>
      <Content />
      <nav className="mt-12 flex justify-between gap-4 border-t border-border pt-6">
        {prev ? <Link href={`/courses/${course}/${prev}`} className={link}>← Lesson {i}</Link> : <span />}
        {next ? (
          <Link href={`/courses/${course}/${next}`} className={buttonVariants({ className: "font-mono tracking-widest uppercase" })}>Lesson {i + 2} →</Link>
        ) : (
          <Link href="/courses" className={link}>All courses</Link>
        )}
      </nav>
    </>
  );
}

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((page) => ({ course, page })),
  );
}
