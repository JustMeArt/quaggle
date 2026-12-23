import Link from "next/link";
import { BlochSphere } from "@/app/ui/bloch-sphere";
import { Workbench } from "@/app/ui/workbench";

export const metadata = { title: "Playground" };

// design/mockup/playground.html: the circuit on deep green, the sphere on mint. No lesson around them, nothing saved
export default function Playground() {
  return (
    <main>
      <section className="on-blueprint">
        <div className="mx-auto max-w-6xl px-4 pt-11 pb-20">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
            <h1 className="text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.12] font-light tracking-tight">Playground</h1>
            <p className="max-w-[44ch] text-muted-foreground">
              Nothing here is saved and nothing can break. New to this? <Link href="/courses/intro/3" className="text-foreground underline underline-offset-4">The intro course</Link> explains it all.
            </p>
          </div>
          <Workbench />
        </div>
      </section>
      <section className="on-tile bg-mint">
        <div className="mx-auto max-w-6xl px-4 py-12 lg:py-18">
          <BlochSphere />
        </div>
      </section>
    </main>
  );
}
