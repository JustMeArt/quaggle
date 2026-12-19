import { CourseTiles, SectionLabel } from "@/app/ui/section";

export const metadata = { title: "Courses" };

export default function Courses() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-10 text-4xl font-light sm:text-5xl">Courses</h1>
      <section className="border-t border-foreground pt-10">
        <SectionLabel n={1}>All courses</SectionLabel>
        <CourseTiles />
      </section>
    </main>
  );
}
