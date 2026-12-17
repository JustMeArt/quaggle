import { notFound } from "next/navigation";

// ponytail: hand-kept list, read content/ with fs in generateStaticParams once courses grow
const courses: Record<string, string[]> = {
  intro: ["1", "2"],
};

export default async function Page({
  params,
}: {
  params: Promise<{ course: string; page: string }>;
}) {
  const { course, page } = await params;

  // also stops paths like ../../secret from reaching the import below
  if (!courses[course]?.includes(page)) {
    notFound();
  }

  const { default: Lesson } = await import(`@/content/${course}/${page}.mdx`);

  return (
    <main>
      <Lesson />
    </main>
  );
}

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, pages]) =>
    pages.map((page) => ({ course, page })),
  );
}
