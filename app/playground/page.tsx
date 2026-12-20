import Link from "next/link";
import { SectionLabel } from "@/app/ui/section";
import { Circuit } from "@/app/ui/circuit";
import { Qubit } from "@/app/ui/qubit";

export const metadata = { title: "Playground" };

// the lesson widgets on their own: no lesson around them, nothing saved
export default function Playground() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Playground</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        The widgets from the lessons, free to play with. New to them? <Link href="/courses/intro/3" className="underline underline-offset-4">The intro course</Link> explains
        both.
      </p>

      <section className="mb-12 border-t border-foreground pt-10">
        <SectionLabel n={1}>One qubit</SectionLabel>
        <p className="max-w-2xl text-muted-foreground">Drag the point around the Bloch sphere, or press a gate to move it. S and T turn the phase: the point goes around the vertical axis.</p>
        <div className="max-w-2xl"><Qubit showGates phase /></div>
      </section>

      <section className="border-t border-foreground pt-10">
        <SectionLabel n={2}>Circuits</SectionLabel>
        <p className="max-w-2xl text-muted-foreground">Three qubits, all starting at |0⟩. Place gates and watch all eight amplitudes.</p>
        <div className="max-w-2xl"><Circuit qubits={3} /></div>
      </section>
    </main>
  );
}
