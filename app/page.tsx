import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CourseTiles, SectionLabel } from "@/app/ui/section";
import { courses } from "@/content/courses";
import { Qubit } from "@/app/ui/qubit";

const corner = "absolute size-5 border-blueprint-foreground";

const explore = [
  { href: "/playground", title: "Playground", about: "Turn a qubit on the Bloch sphere, build small circuits, watch every amplitude." },
  { href: "/articles", title: "Articles", about: "Longer reads around the courses: hardware, noise, how to read a paper." },
  { href: "/glossary", title: "Glossary", about: "Every term the courses define, in one line, linked to where it's introduced." },
  { href: "/resources", title: "Resources", about: "Videos, books and tools from elsewhere, sorted by level." },
];

export default function Home() {
  const lessons = Object.values(courses).flat().length;

  return (
    <main className="mx-auto max-w-5xl px-4">
      {/* blueprint cover sheet */}
      <div className="blueprint-grid relative my-10 grid gap-10 px-6 pt-14 pb-10 sm:px-12 lg:grid-cols-[1fr_auto] lg:items-center">
        <span className={`${corner} top-3 left-3 border-t-2 border-l-2`} />
        <span className={`${corner} right-3 bottom-3 border-r-2 border-b-2`} />

        <div>
          <span className="font-mono text-xs font-semibold tracking-widest text-blueprint-muted uppercase">
            quantum computing // from zero
          </span>
          <h1 className="mt-3 mb-4 text-4xl leading-tight font-light sm:text-6xl">
            Learn quantum<br />computing
          </h1>
          <p className="mb-8 max-w-md text-blueprint-muted">
            Start with bits, probability and squares. Build up to qubits, gates and your first quantum algorithms, with a Bloch sphere and circuits to play with on the way.
          </p>
          <Link href="/courses" className={buttonVariants({ variant: "highlight", className: "h-12 min-w-52 justify-between px-4" })}>
            Start learning <span aria-hidden>→</span>
          </Link>
          <div className="mt-7 flex max-w-xs items-center gap-2 font-mono text-[11px] text-blueprint-muted before:flex-1 before:border-t before:border-dashed before:border-blueprint-muted after:flex-1 after:border-t after:border-dashed after:border-blueprint-muted">
            {Object.keys(courses).length} courses · {lessons} lessons · ~10 min each
          </div>
        </div>

        {/* a live qubit to try right away: the lesson widget in blueprint colours, sphere above its numbers */}
        <div className="blueprint-widget lg:w-72 [&_figure]:my-0 [&_figure]:border-0 [&_figure]:p-0 [&_figure]:sm:flex-col [&_figure]:sm:items-stretch">
          <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-blueprint-muted uppercase">Try it: one qubit</p>
          <Qubit showGates a={0.6} b={0.8} />
        </div>
      </div>

      <section className="border-t border-foreground py-10">
        <SectionLabel n={1}>Learning paths</SectionLabel>
        <CourseTiles />
      </section>

      <section className="border-t border-foreground py-10">
        <SectionLabel n={2}>Explore</SectionLabel>
        <div className="grid gap-px p-px sm:grid-cols-2 lg:grid-cols-4">
          {explore.map(({ href, title, about }) => (
            <Link key={href} href={href} className="flex min-h-32 flex-col bg-card p-4 outline outline-border transition-colors hover:bg-accent">
              <h3 className="mb-2 font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{about}</p>
              <span className="mt-auto pt-4 text-right text-link" aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
