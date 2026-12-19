import { Suspense } from "react";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { CopyLink } from "@/app/ui/copy-link";
import { db } from "@/db";
import { certificate } from "@/db/schema";

// ponytail: same title for every certificate; the name in it needs a cached generateMetadata
export const metadata = { title: "Certificate", description: "A Quaggle course certificate" };

type Params = Promise<{ id: string }>;

const corner = "absolute size-5 border-blueprint-foreground";

// Public: anyone with the link can see it, no login.
export default function Page({ params }: { params: Params }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <Suspense fallback={<p>Loading certificate…</p>}>
        <Certificate params={params} />
      </Suspense>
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

  return (
    <>
      <div className="blueprint-grid relative px-6 pt-14 pb-10 sm:px-12">
        <span className={`${corner} top-3 left-3 border-t-2 border-l-2`} />
        <span className={`${corner} right-3 bottom-3 border-r-2 border-b-2`} />
        <span className="font-mono text-xs font-semibold tracking-widest text-blueprint-muted uppercase">
          Quaggle // certificate of completion
        </span>
        <p className="mt-8 text-blueprint-muted">This certifies that</p>
        <h1 className="mt-2 mb-6 text-4xl leading-tight font-light break-words sm:text-6xl">{cert.name}</h1>
        <p className="text-blueprint-muted">
          completed the course <span className="font-semibold text-blueprint-foreground capitalize">{cert.course.replaceAll("-", " ")}</span>
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-1 font-mono text-[11px] text-blueprint-muted">
          <span>ISSUED {date.toUpperCase()}</span>
          <span>ID {id.slice(0, 8).toUpperCase()}</span>
        </div>
      </div>
      <div className="mt-6">
        <CopyLink />
      </div>
    </>
  );
}
