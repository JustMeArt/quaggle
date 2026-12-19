import { SectionLabel } from "@/app/ui/section";

export const metadata = { title: "Resources" };

// Hand-picked links, easiest first. kind = what you do with it: watch, read or do.
const levels = [
  {
    title: "Starting out",
    links: [
      { kind: "watch", href: "https://www.youtube.com/watch?v=RQWpF2Gb-gU", label: "3Blue1Brown: But what is quantum computing?", note: "Grover's algorithm drawn out, and why a quantum computer is not 'trying every answer at once'." },
      { kind: "read", href: "https://quantum.country", label: "Quantum Country", note: "Essays by Andy Matuschak and Michael Nielsen with built-in review questions so it sticks." },
      { kind: "do", href: "https://quantum.cloud.ibm.com/composer", label: "IBM Quantum Composer", note: "Drag gates onto a circuit in the browser and run it, no install." },
      { kind: "do", href: "https://algassert.com/quirk", label: "Quirk", note: "Fast drag-and-drop circuit simulator that shows the state after every gate." },
    ],
  },
  {
    title: "Going further",
    links: [
      { kind: "watch", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information", label: "Basics of quantum information (John Watrous)", note: "IBM's video course with notes, the maths done carefully from the start." },
      { kind: "do", href: "https://quantum.cloud.ibm.com/docs/en/guides/install-qiskit", label: "Install Qiskit", note: "Set up Python and Qiskit on your own machine." },
      { kind: "do", href: "https://quantum.cloud.ibm.com/docs/en/tutorials", label: "Qiskit tutorials", note: "Worked notebooks, from first circuits to real hardware." },
      { kind: "watch", href: "https://www.youtube.com/@qiskit", label: "Qiskit on YouTube", note: "Talks, coding sessions and short explainers." },
      { kind: "read", href: "https://www.scottaaronson.com/democritus/", label: "Quantum Computing Since Democritus (lecture notes)", note: "Scott Aaronson on what quantum computers can and can't do, with jokes." },
    ],
  },
  {
    title: "Deeper",
    links: [
      { kind: "read", href: "https://arxiv.org/abs/1907.09415", label: "Ronald de Wolf: Quantum Computing lecture notes", note: "Free, compact university course: algorithms, complexity, error correction." },
      { kind: "read", href: "https://www.preskill.caltech.edu/ph229/", label: "John Preskill: Caltech Ph219 notes", note: "The classic graduate notes on quantum information and computation." },
      { kind: "read", href: "https://quantumalgorithmzoo.org", label: "Quantum Algorithm Zoo", note: "Catalogue of known quantum algorithms and their speedups." },
      { kind: "read", href: "https://arxiv.org/list/quant-ph/new", label: "New papers on arXiv (quant-ph)", note: "Where research appears first, every weekday." },
      { kind: "read", href: "https://scottaaronson.blog/", label: "Shtetl-Optimized", note: "Aaronson's blog: sober takes on new quantum claims." },
    ],
  },
];

export default function Resources() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Resources</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Good things to watch, read and do outside Quaggle, easiest first.</p>
      {levels.map(({ title, links }, i) => (
        <section key={title} className="mb-12 border-t border-foreground pt-10">
          <SectionLabel n={i + 1}>{title}</SectionLabel>
          <ul className="divide-y divide-border">
            {links.map(({ kind, href, label, note }) => (
              <li key={href} className="flex gap-4 py-4">
                <span className="w-12 shrink-0 pt-0.5 font-mono text-xs text-muted-foreground uppercase">{kind}</span>
                <div>
                  <a href={href} className="font-semibold hover:underline">
                    {label} <span aria-hidden>↗</span>
                  </a>
                  <p className="text-sm text-muted-foreground">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
