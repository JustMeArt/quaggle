import { type CSSProperties, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { CopyLink } from "@/app/ui/copy-link";
import { courseName, courses, courseTile } from "@/content/courses";
import { db } from "@/db";
import { certificate } from "@/db/schema";
import { lessonAnswers } from "@/lib/progress";
import { seededRun } from "@/lib/slits";
import { cn } from "@/lib/utils";

// ponytail: same title for every certificate; the name in it needs a cached generateMetadata
export const metadata = { title: "Certificate", description: "A Quaggle course certificate" };

type Params = Promise<{ id: string }>;

// Public: anyone with the link can see it, no login.
export default function Page({ params }: { params: Params }) {
  return (
    <main className="on-blueprint certificate-page">
      <div className="mx-auto min-h-[70vh] max-w-[66rem] px-4 py-6 sm:py-15 print:max-w-none print:p-0">
        <Suspense fallback={<p>Loading certificate…</p>}>
          <Certificate params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function Certificate({ params }: { params: Params }) {
  const { id } = await params;
  // only the fields shown here: never select userId into a public page
  const [cert] = await db
    .select({ name: certificate.name, course: certificate.course, issuedAt: certificate.issuedAt })
    .from(certificate)
    .where(eq(certificate.id, id));
  if (!cert) notFound();

  const date = cert.issuedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  // ponytail: counts the course as it is today; save the counts with the certificate once finished courses get new lessons
  const lessons = Object.hasOwn(courses, cert.course) ? courses[cert.course] : [];
  const questions = lessons.length ? Object.values(await lessonAnswers(cert.course)).flatMap(Object.keys).length : 0;

  return (
    <>
      <div className="on-tile grid bg-(--tile) print-color-exact md:aspect-3/2 md:grid-cols-[1.25fr_1fr] print:aspect-auto print:h-[99vh] print:grid-cols-[1.25fr_1fr]" style={{ "--tile": courseTile(cert.course) } as CSSProperties}>
        <div className="flex min-w-0 flex-col p-6 sm:p-12">
          <span className="font-pixel text-2xl leading-none">Quaggle</span>
          <div className="my-auto py-8">
            <p>Certificate for</p>
            <h1 className={cn("mt-1 mb-4 font-light tracking-[-.045em] wrap-anywhere", cert.name.length > 20 ? "text-[clamp(2rem,4.4vw,3.1rem)]" : "text-[clamp(2.5rem,6.4vw,4.75rem)]", "leading-none")}>{cert.name}</h1>
            <p className="text-xl leading-snug">who finished the course <strong className="font-semibold">{courseName(cert.course)}</strong></p>
          </div>
          <p className="flex flex-wrap gap-x-8 gap-y-1">
            <span>{date}</span>
            {lessons.length > 0 && <span>{lessons.length} lessons, {questions} questions, all solved</span>}
            <span className="font-mono">{id.slice(0, 8).toUpperCase()}</span>
          </p>
        </div>
        <div className="flex min-h-0 flex-col bg-code text-(--tile)">
          <Dots id={id} />
          <p className="px-5 pb-4.5 text-sm">900 dots behind two slits. No other certificate has the same ones.</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pt-7 print:hidden">
        <CopyLink />
        <p className="max-w-[44ch] text-muted-foreground">
          Quaggle teaches quantum computing from zero.{" "}
          <Link href={lessons.length ? `/courses/${cert.course}/${lessons[0]}` : "/courses"} className="text-foreground underline decoration-1 underline-offset-4 hover:decoration-3">Take this course</Link>
        </p>
      </div>
    </>
  );
}

// one path instead of 900 elements
const Dots = ({ id }: { id: string }) => (
  <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" className="aspect-5/4 min-h-0 w-full fill-current md:aspect-auto md:flex-1 print:aspect-auto print:flex-1" aria-hidden>
    <path d={seededRun(id, 900).map(([u, v]) => `M${(198 + u * 184).toFixed(1)} ${(14 + v * 452).toFixed(1)}h4v4h-4z`).join("")} />
  </svg>
);
