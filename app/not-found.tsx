import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Not found" };

// shown for unknown URLs and wherever a page calls notFound()
export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="blueprint-grid px-6 py-14 sm:px-12">
        <span className="font-pixel text-6xl">404</span>
        <p className="mt-4 mb-8 max-w-md text-blueprint-muted">This page doesn&apos;t exist. Maybe it was measured and collapsed.</p>
        <Link href="/courses" className={buttonVariants({ variant: "highlight", className: "h-12 min-w-52 justify-between px-4" })}>
          All courses <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
