import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CourseTiles, SectionLabel } from "@/app/ui/section";
import { courses } from "@/content/courses";

const corner = "absolute size-5 border-blueprint-foreground";

export default function Home() {
  const lessons = Object.values(courses).flat().length;

  return (
    <main className="mx-auto max-w-5xl px-4">
      {/* blueprint cover sheet */}
      <div className="blueprint-grid relative my-10 px-6 pt-14 pb-10 sm:px-12">
        <span className={`${corner} top-3 left-3 border-t-2 border-l-2`} />
        <span className={`${corner} right-3 bottom-3 border-r-2 border-b-2`} />
        <div className="absolute top-10 right-10 hidden border border-blueprint-muted font-mono text-[11px] text-blueprint-muted sm:block [&>div]:border-b [&>div]:border-blueprint-muted [&>div]:px-2.5 [&>div]:py-1.5 [&>div:last-child]:border-0">
          <div>QUAGGLE</div>
          <div>SHEET 01 / {String(lessons).padStart(2, "0")}</div>
          <div>REV A · PROTOTYPE</div>
        </div>

        <span className="font-mono text-xs font-semibold tracking-widest text-blueprint-muted uppercase">
          quantum computing // from zero
        </span>
        <h1 className="mt-3 mb-4 text-4xl leading-tight font-light sm:text-6xl">
          Learn quantum<br />computing
        </h1>
        <p className="mb-8 max-w-md text-blueprint-muted">
          Quaggle is your friendly neighborhood Quantum Computing one-stop shop. Get started today on your journey to the future
        </p>
        <Link href="/courses" className={buttonVariants({ variant: "highlight", className: "h-12 min-w-52 justify-between px-4" })}>
          Start learning <span aria-hidden>→</span>
        </Link>
        <div className="mt-7 flex max-w-xs items-center gap-2 font-mono text-[11px] text-blueprint-muted before:flex-1 before:border-t before:border-dashed before:border-blueprint-muted after:flex-1 after:border-t after:border-dashed after:border-blueprint-muted">
          ~ 10 min per lesson
        </div>
      </div>

      <section className="border-t border-foreground py-10">
        <SectionLabel n={1}>Learning paths</SectionLabel>
        <CourseTiles />
      </section>
    </main>
  );
}
