import { Suspense } from "react";
import { notFound } from "next/navigation";

// ponytail: hand-kept list, read content/ with fs in generateStaticParams once courses grow
const courses: Record<string, string[]> = {
  intro: ["1", "2"],
};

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
  return <Content />;
}

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((page) => ({ course, page })),
  );
}
