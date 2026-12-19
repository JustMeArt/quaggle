import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-heading text-4xl sm:text-6xl">Quaggle</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Quaggle is your friendly neighborhood Quantum Computing one-stop shop. Get started today on your journey to the future
      </p>
      <Link href="/courses" className={buttonVariants({ size: "lg", className: "mt-8 font-mono tracking-widest uppercase" })}>
        Start learning →
      </Link>
    </main>
  );
}
