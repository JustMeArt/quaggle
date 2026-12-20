import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { claimCertificate } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { courseName, courses } from "@/content/courses";
import { db } from "@/db";
import { certificate } from "@/db/schema";
import { auth } from "@/lib/auth";
import { isCourseComplete } from "@/lib/progress";

export const metadata = { title: "Get your certificate" };

type Params = Promise<{ course: string }>;

export default function Page({ params }: { params: Params }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Suspense fallback={<p>Loading…</p>}>
        <Claim params={params} />
      </Suspense>
    </main>
  );
}

async function Claim({ params }: { params: Params }) {
  const { course } = await params;
  if (!Object.hasOwn(courses, course)) notFound();

  const back = <Link href={`/courses/${course}/${courses[course][0]}`} className="underline underline-offset-4">Back to the course</Link>;
  const session = await auth.api.getSession({ headers: await headers() });

  let body;
  if (!session) {
    body = <p>Sign in with GitHub (top right) to get your certificate. {back}</p>;
  } else if (!(await isCourseComplete(session.user.id, course))) {
    body = <p>Answer every question in the course correctly first. {back}</p>;
  } else {
    // already claimed? prefill that name so a second submit is a typo fix
    const [existing] = await db
      .select({ id: certificate.id, name: certificate.name })
      .from(certificate)
      .where(and(eq(certificate.userId, session.user.id), eq(certificate.course, course)));

    body = (
      <form action={claimCertificate} className="max-w-md border-l-3 border-primary bg-card p-6">
        <input type="hidden" name="course" value={course} />
        <label className="font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase" htmlFor="name">
          Name on certificate
        </label>
        {/* pattern: at least one non-space character; the server checks again */}
        <input
          id="name"
          name="name"
          defaultValue={existing?.name ?? session.user.name}
          required
          maxLength={100}
          pattern=".*\S.*"
          autoComplete="name"
          className="mt-2 w-full border-b border-input bg-background px-3 py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        <Button type="submit" className="mt-5 h-11 min-w-44 justify-between px-4">
          {existing ? "Update name" : "Get certificate"} <span aria-hidden>→</span>
        </Button>
        {existing && (
          <p className="mt-4 text-sm">
            <Link href={`/certificates/${existing.id}`} className="text-link underline underline-offset-4">View your certificate</Link>
          </p>
        )}
      </form>
    );
  }

  return (
    <>
      <p className="mb-5 font-mono text-xs font-semibold tracking-widest uppercase">
        <Link href="/courses" className="underline underline-offset-4">Courses</Link> / {courseName(course)} / Certificate
      </p>
      <h1 className="mb-8 text-4xl font-light">Course certificate</h1>
      {body}
    </>
  );
}
