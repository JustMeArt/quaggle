import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { Bars, bigCircuit, CircuitArt, Code, Grid, kickback, Paper, Waves } from "@/app/ui/home-art";
import { Openings } from "@/app/ui/openings";
import { QuestionPixels } from "@/app/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { courseInfo, courseName, courses } from "@/content/courses";
import { articles } from "@/lib/articles";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-6xl px-4";
const big = "text-3xl leading-[1.12] font-light tracking-tight text-balance sm:text-5xl";

// how each course looks here; a course without an entry still gets a plain wide tile
const looks: Record<string, { title?: string; className: string; art: ReactNode }> = {
  intro: { className: "bg-mint", art: <Bars /> },
  qiskit: { className: "bg-coral", art: <Code /> },
  "quantum-algorithms": { title: "Ask once, know the answer", className: "bg-pale lg:col-span-2", art: <CircuitArt wires={2} gates={kickback} fill="fill-pale" /> },
};

// the lead story, then two next to it
const stories = [
  { slug: "what-is-a-quantum-computer", className: "bg-mint", art: <Waves /> },
  { slug: "physical-vs-logical-qubits", className: "bg-coral", art: <Grid /> },
  { slug: "how-to-read-a-quantum-paper", className: "bg-pale", art: <Paper /> },
].flatMap((story) => {
  const article = articles.find((a) => a.slug === story.slug);
  return article ? [{ ...story, ...article }] : [];
});

const Intro = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="grid items-end gap-x-12 gap-y-4 pt-16 pb-10 sm:pt-24 sm:pb-12 md:grid-cols-[1.3fr_1fr]">
    <h2 className={big}>{title}</h2>
    <p className="max-w-[44ch] text-lg text-muted-foreground">{children}</p>
  </div>
);

export default function Home() {
  const lessons = Object.values(courses).flat().length;
  const [lead, ...side] = stories;

  return (
    <main data-home>
      <Openings />

      <section className={wrap}>
        <Intro title="Start with a coin flip. End with a quantum algorithm.">
          {Object.keys(courses).length} courses, {lessons} short lessons. Every word is explained the first time it shows up.
        </Intro>
        <div className="grid gap-4 pb-16 sm:pb-28 lg:grid-cols-[1.9fr_1fr]">
          {Object.entries(courses).map(([course, pages]) => {
            const look = looks[course] ?? { className: "bg-pale lg:col-span-2", art: null };
            const wide = look.className.includes("col-span-2");
            return (
              <Link key={course} href={`/courses/${course}/${pages[0]}`} className={cn("on-tile group grid gap-6 p-6", wide ? "min-h-72 lg:grid-cols-[1fr_1.2fr]" : "min-h-96", look.className)}>
                <div className="flex flex-col">
                  <h3 className="text-3xl leading-tight font-light text-balance group-hover:underline group-hover:decoration-1 group-hover:underline-offset-6">{look.title ?? courseInfo[course]?.headline ?? courseName(course)}</h3>
                  <p className="mt-3 max-w-[46ch]">{courseInfo[course]?.about}</p>
                  {!wide && <div className="mt-auto pt-8">{look.art}</div>}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-6 text-sm">
                    <span>
                      {courseName(course)}, {pages.length} lessons
                      {/* per visitor, so streamed in after the static tile */}
                      <Suspense fallback={<span className="mt-2 block h-2" />}>
                        <span className="mt-2 block"><QuestionPixels course={course} /></span>
                      </Suspense>
                    </span>
                    <span className="text-lg" aria-hidden>→</span>
                  </div>
                </div>
                {wide && <div className="flex items-center">{look.art}</div>}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-cta py-16 text-cta-foreground sm:py-24">
        <div className={cn(wrap, "grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_1.3fr]")}>
          <div>
            <h2 className={big}>Build a circuit. See every number.</h2>
            <p className="mt-4 mb-7 max-w-[38ch] text-lg">Drop gates on wires, turn a qubit on the Bloch sphere, copy the result as Qiskit code.</p>
            <Link href="/playground" className={cn(buttonVariants(), "h-13 gap-7 bg-cta-foreground px-5 text-base font-semibold text-mint hover:bg-cta-foreground/85")}>
              Open the playground <span aria-hidden>→</span>
            </Link>
          </div>
          <CircuitArt wires={3} gates={bigCircuit} fill="fill-cta" />
        </div>
      </section>

      <section className={wrap}>
        <Intro title="Read around it">
          The bigger picture, outside the courses. <Link href="/articles" className="text-link underline underline-offset-4">All articles</Link>
        </Intro>
        <div className="grid gap-8 pb-16 sm:pb-28 md:grid-cols-[2fr_1fr]">
          {lead && <Story {...lead} lead />}
          <div className="grid content-start gap-8">
            {side.map((story) => <Story key={story.slug} {...story} />)}
          </div>
        </div>
      </section>
    </main>
  );
}

function Story({ slug, title, about, area, draft, art, className, lead = false }: (typeof stories)[number] & { lead?: boolean }) {
  return (
    <Link href={`/articles/${slug}`} className="group block">
      <div className={cn("on-tile mb-4 overflow-hidden", className)}>{art}</div>
      <p className="mb-2 flex gap-4 text-sm">
        <span className="font-semibold">{area}</span>
        {draft && <span className="text-muted-foreground">Coming soon</span>}
      </p>
      <h3 className={cn("text-balance group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4", lead ? "text-3xl leading-tight font-light sm:text-4xl" : "text-xl leading-snug")}>{title}</h3>
      {lead && <p className="mt-3 max-w-[56ch] text-muted-foreground">{about}</p>}
    </Link>
  );
}
