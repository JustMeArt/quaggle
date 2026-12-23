import { type CSSProperties, type ReactNode, Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { Gauge } from "lucide-react";
import { claimCertificate } from "@/app/actions";
import { SignIn } from "@/app/ui/auth-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { courseName, courses, courseTile } from "@/content/courses";
import { db } from "@/db";
import { certificate } from "@/db/schema";
import { auth } from "@/lib/auth";
import { isDone, nextUp, type Step } from "@/lib/path";
import { courseSteps } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const metadata = { title: "Get your certificate" };

type Params = Promise<{ course: string }>;

const action = "h-13 gap-7 px-5 text-base font-semibold";
const dark = "bg-cta-foreground text-mint hover:bg-cta-foreground/85";
const outline = "border-current bg-transparent dark:border-current dark:bg-transparent";
const line = "text-xl leading-snug font-light sm:text-3xl";

export default function Page({ params }: { params: Params }) {
  return (
    <main>
      <Suspense fallback={<p className="mx-auto min-h-[70vh] max-w-6xl px-4 py-12">Loading…</p>}>
        <Claim params={params} />
      </Suspense>
    </main>
  );
}

// The certificate-to-be: a band in the course's colour, the name still to fill in, the course's wire at the bottom
async function Claim({ params }: { params: Params }) {
  const { course } = await params;
  if (!Object.hasOwn(courses, course)) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const steps = await courseSteps(course, !!session);
  const next = nextUp(steps);

  let body: ReactNode;
  if (!session) {
    body = (
      <Wait title="Sign in to get your certificate." text="It belongs to your account, so we need to know who solved the questions.">
        <SignIn className={cn(action, dark)} />
      </Wait>
    );
  } else if (next) {
    const left = steps.filter((s) => !isDone(s)).length;
    body = (
      <Wait title={`${left} ${left === 1 ? "lesson" : "lessons"} to go.`} text={`Solve every question in ${courseName(course)} and this page turns into your certificate.`}>
        <Link href={`/courses/${course}/${next.page}`} className={cn(buttonVariants(), action, dark)}>
          {steps.some((s) => s.solved) ? "Continue" : "Start"} with lesson {steps.indexOf(next) + 1} <span aria-hidden>→</span>
        </Link>
      </Wait>
    );
  } else {
    // already claimed? prefill that name so a second submit is a typo fix
    const [existing] = await db
      .select({ id: certificate.id, name: certificate.name })
      .from(certificate)
      .where(and(eq(certificate.userId, session.user.id), eq(certificate.course, course)));

    body = (
      <form action={claimCertificate}>
        <input type="hidden" name="course" value={course} />
        <h1><label htmlFor="name">{existing ? "You have this one already. Typo in the name?" : "You made it. Which name goes on it?"}</label></h1>
        {/* pattern: at least one non-space character; the server checks again */}
        <input
          id="name"
          name="name"
          defaultValue={existing?.name ?? session.user.name}
          required
          maxLength={100}
          pattern=".*\S.*"
          autoComplete="name"
          className="mt-3 mb-6 w-full border-b-3 border-current bg-white/35 pb-1 text-[clamp(2.75rem,10vw,8.25rem)] leading-none font-light tracking-[-.045em] outline-none focus:bg-white"
        />
        <p className={line}>finished the course <strong className="font-semibold">{courseName(course)}</strong></p>
        <div className="mt-6 flex flex-wrap gap-3">
          {existing && (
            <Link href={`/certificates/${existing.id}`} className={cn(buttonVariants(), action, dark)}>
              View certificate <span aria-hidden>→</span>
            </Link>
          )}
          <Button type="submit" variant={existing ? "outline" : "default"} className={cn(action, existing ? outline : dark)}>
            {existing ? "Update name" : <>Get certificate <span aria-hidden>→</span></>}
          </Button>
        </div>
      </form>
    );
  }

  return (
    <section className="on-tile bg-(--tile)" style={{ "--tile": courseTile(course) } as CSSProperties}>
      <div className="mx-auto grid min-h-[min(44rem,78vh)] max-w-6xl content-between gap-12 px-4 pt-7 pb-14 sm:gap-18">
        <p className="font-mono text-xs font-semibold tracking-widest uppercase">
          <Link href="/courses" className="underline underline-offset-4">Courses</Link> / <Link href={`/courses/${course}/${courses[course][0]}`} className="underline underline-offset-4">{courseName(course)}</Link> / Certificate
        </p>
        {body}
        <Wire steps={steps} />
      </div>
    </section>
  );
}

const Wait = ({ title, text, children }: { title: string; text: string; children: ReactNode }) => (
  <div>
    <h1 className="max-w-[16ch] text-[clamp(2rem,5.2vw,4rem)] leading-[1.12] font-light tracking-tight text-balance">{title}</h1>
    <p className={cn(line, "mt-4 mb-7 max-w-[44ch]")}>{text}</p>
    {children}
  </div>
);

// the course from left to right, finished lessons filled in, a measurement at the end
function Wire({ steps }: { steps: Step[] }) {
  const gate = "relative grid aspect-square w-[clamp(1.55rem,4.2vw,2.9rem)] place-items-center border-2 border-current";
  return (
    <div role="img" aria-label={`${steps.filter(isDone).length} of ${steps.length} lessons done`} className={cn("relative flex justify-between before:absolute before:inset-x-0 before:top-1/2 before:-translate-y-1/2 before:bg-current", steps.every(isDone) ? "before:h-2" : "before:h-0.5")}>
      {steps.map((s, i) => (
        <span key={s.page} className={cn(gate, "font-mono text-xs sm:text-base", isDone(s) ? "border-cta-foreground bg-cta-foreground text-(--tile)" : "bg-(--tile)")}>{i + 1}</span>
      ))}
      <span className={cn(gate, "bg-(--tile)")}><Gauge className="size-[66%]" /></span>
    </div>
  );
}
