import { Suspense, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { BuildUp } from "@/app/ui/build-up";
import { Bars, CircuitArt, Code, kickback } from "@/app/ui/home-art";
import { buttonVariants } from "@/components/ui/button";
import { courseInfo, courseName, courses, titles, upcoming } from "@/content/courses";
import { isDone, nextUp, type Step } from "@/lib/path";
import { lessonAnswers, mySolved } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const metadata = { title: "Courses" };

// The page is one long circuit: a wire from |0⟩ in the opening down through every course, each lesson a gate on it.
// Opening and bands share these columns, so the wire is one straight line (gates are 44px, the wire runs through their middle).
const cols = "mx-auto grid max-w-6xl px-4 lg:grid-cols-[1fr_1.05fr] lg:gap-x-18";
const big = "text-3xl leading-[1.12] font-light tracking-tight text-balance sm:text-5xl";
const thin = "left-[21px] w-0.5 bg-current";
const thick = "left-[18px] w-2 bg-current";
const action = "h-13 gap-7 px-5 text-base font-semibold";
const dark = "bg-cta-foreground text-mint hover:bg-cta-foreground/85";

// band colour and drawing; beside: a small drawing that fits next to the button. A course without an entry gets a plain pale band
const looks: Record<string, { tile: string; art: ReactNode; beside?: boolean }> = {
  intro: { tile: "var(--mint)", art: <Bars /> },
  qiskit: { tile: "var(--coral)", art: <Code />, beside: true },
  "quantum-algorithms": { tile: "var(--pale)", art: <CircuitArt wires={2} gates={kickback} fill="fill-(--tile)" /> },
};

const href = (s: Step) => `/courses/${s.course}/${s.page}`;

// every lesson in order; `mine` adds the visitor's solved questions
async function loadSteps(mine: boolean) {
  const perCourse = await Promise.all(
    Object.entries(courses).map(async ([course, pages]): Promise<Step[]> => {
      const answers = await lessonAnswers(course);
      const solved = mine ? await mySolved(course) : new Set<string>();
      return pages.map((page) => {
        const ids = Object.keys(answers[page]);
        return { course, page, title: titles[course][page], total: ids.length, solved: ids.filter((id) => solved.has(id)).length };
      });
    }),
  );
  return perCourse.flat();
}

// Shows its part as for a new visitor at once (static), then streams in the visitor's own version
type Part = (steps: Step[]) => ReactNode;
const Mine = ({ fresh, children }: { fresh: Step[]; children: Part }) => (
  <Suspense fallback={children(fresh)}>
    <Loaded>{children}</Loaded>
  </Suspense>
);
const Loaded = async ({ children }: { children: Part }) => children(await loadSteps(true));

export default async function Courses() {
  const fresh = await loadSteps(false);

  return (
    <main>
      <section className="bg-blueprint text-blueprint-foreground">
        <div className={cols}>
          <div className="py-12 lg:pt-18 lg:pb-16">
            <h1 className="text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.12] font-light tracking-tight text-balance">From a coin flip to a quantum algorithm.</h1>
            <Mine fresh={fresh}>{(steps) => <Go steps={steps} />}</Mine>
            <nav aria-label="Jump to a course" className="mt-8 flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
              {Object.keys(courses).map((course) => (
                <a key={course} href={`#${course}`} className="border-b border-blueprint-foreground/45 hover:border-current">{courseName(course)}</a>
              ))}
            </nav>
          </div>
          <div className="hidden flex-col pt-30 lg:flex" aria-hidden>
            <b className="w-11 text-center font-mono text-2xl leading-none font-normal">|0⟩</b>
            <span className="relative mt-3.5 flex-1">
              <Mine fresh={fresh}>{(steps) => <i className={cn("absolute inset-y-0", isDone(steps[0]) ? thick : thin)} />}</Mine>
            </span>
          </div>
        </div>
      </section>

      {Object.entries(courses).map(([course, pages], i) => {
        const info = courseInfo[course];
        const look = looks[course] ?? { tile: "var(--pale)", art: null };
        const name = courseName(course);
        return (
          <section key={course} id={course} className="on-tile bg-(--tile)" style={{ "--tile": look.tile } as CSSProperties}>
            <div className={cols}>
              <div className={cn("grid content-start self-start pt-14 lg:sticky lg:top-0 lg:py-24", look.beside && "sm:grid-cols-[1fr_auto] sm:gap-x-8")}>
                <div className="col-span-full">
                  <Num n={i + 1}>{name}, {pages.length} lessons</Num>
                  <h2 className={big}>{info?.headline ?? name}</h2>
                  <p className="mt-4 max-w-[46ch]">{info?.about}</p>
                </div>
                {info && <p className="mt-4 max-w-[46ch]"><strong>You need:</strong> {info.needs}</p>}
                <div className={look.beside ? "mt-8 sm:col-start-2 sm:row-span-2 sm:row-start-2 sm:mt-4 sm:self-end" : "mt-9"}>
                  <BuildUp>{look.art}</BuildUp>
                </div>
                <div className="mt-8">
                  <Mine fresh={fresh}>
                    {(steps) => {
                      const own = steps.filter((s) => s.course === course);
                      const next = nextUp(own);
                      return (
                        <Link href={next ? href(next) : `/courses/${course}/certificate`} className={cn(buttonVariants(), action, dark)}>
                          {!next ? "Your certificate" : own.some((s) => s.solved) ? `Continue ${name}` : `Start ${name}`} <span aria-hidden>→</span>
                        </Link>
                      );
                    }}
                  </Mine>
                </div>
              </div>
              <Mine fresh={fresh}>{(steps) => <Wire steps={steps} course={course} />}</Mine>
            </div>
          </section>
        );
      })}

      {upcoming.map(({ name, about }, i) => (
        <section key={name} className={cols}>
          <div className="pt-14 lg:py-24">
            <Num n={Object.keys(courses).length + i + 1}>Coming later</Num>
            <h2 className={big}>{name}</h2>
            <p className="mt-4 max-w-[46ch] text-muted-foreground">{about}</p>
          </div>
          <div className="pt-10 pb-14 text-muted-foreground lg:py-0" aria-hidden>
            <i className="ml-[21px] block h-14 border-l-2 border-dashed border-current lg:h-40" />
            <span className="grid size-11 place-items-center border-2 border-dashed border-current font-mono">?</span>
          </div>
        </section>
      ))}
    </main>
  );
}

const Num = ({ n, children }: { n: number; children: ReactNode }) => (
  <p className="mb-5 flex items-baseline gap-4">
    <span className="font-pixel text-6xl leading-none">{String(n).padStart(2, "0")}</span>
    <span>{children}</span>
  </p>
);

// the opening's line and button
function Go({ steps }: { steps: Step[] }) {
  const next = nextUp(steps);
  const done = steps.filter(isDone).length;
  const started = steps.some((s) => s.solved);
  const [text, to, label] = !next
    ? [`All ${steps.length} lessons done. Now build something of your own.`, "/playground", "Open the playground"]
    : started
      ? [`${done} of ${steps.length} lessons done. Pick up where you stopped.`, href(next), `Continue: ${next.title}`]
      : [`${Object.keys(courses).length} courses, ${steps.length} lessons. Each one builds on the one before.`, href(next), `Start with ${courseName(next.course)}`];
  return (
    <>
      <p className="mt-5 mb-7 text-lg">{text}</p>
      <Link href={to} className={cn(buttonVariants({ variant: "cta" }), action, "h-auto min-h-13 max-w-full py-3 whitespace-normal")}>
        {label} <span aria-hidden>→</span>
      </Link>
    </>
  );
}

// one course's stretch of the wire, thick behind finished lessons
function Wire({ steps, course }: { steps: Step[]; course: string }) {
  const here = steps.some((s) => s.solved) ? nextUp(steps) : undefined;
  const own = steps.filter((s) => s.course === course);
  return (
    <ol className="relative pt-10 pb-10 lg:py-24">
      <i aria-hidden className={cn("absolute top-10 bottom-0 lg:top-0", own.every(isDone) ? thick : thin)} />
      {own.map((s, i) => {
        const done = isDone(s);
        return (
          <li key={s.page} className="relative pb-4 last:pb-0">
            {done && <i aria-hidden className={cn("absolute top-0 bottom-0", thick, i === 0 && "lg:-top-24")} />}
            <Link href={href(s)} aria-current={s === here ? "step" : undefined} className="group relative grid min-h-11 grid-cols-[2.75rem_1fr_auto] items-center gap-4 text-lg leading-snug sm:gap-5">
              <span className={cn("grid size-11 place-items-center border-2 border-cta-foreground bg-(--tile) font-mono text-base transition-colors group-hover:bg-cta-foreground group-hover:text-mint", done && "bg-cta-foreground text-mint", s === here && "bg-white outline-4 outline-cta-foreground")}>{i + 1}</span>
              <span className={cn("decoration-1 underline-offset-4 group-hover:underline", s === here && "font-semibold")}>
                {s.title}
                {s === here && <span className="block text-sm font-normal">You are here</span>}
              </span>
              <span className="flex gap-0.5">
                {Array.from({ length: s.total }, (_, q) => <i key={q} aria-hidden className={cn("size-2 border border-current", q < s.solved && "bg-current")} />)}
                <span className="sr-only">{s.solved} of {s.total} questions solved</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
