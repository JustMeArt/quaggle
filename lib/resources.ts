import { Code, FileText, Play } from "lucide-react";

export const icons = { watch: Play, read: FileText, do: Code };

// Hand-picked links, easiest first. kind = what you do with it: watch, read or do.
// featured: also shown as a tile in the footer. when: one line on who the level is for.
export const levels: { title: string; when: string; links: { kind: keyof typeof icons; href: string; label: string; note: string; featured?: boolean }[] }[] = [
  {
    title: "Starting out",
    when: "For any time, even next to the Intro course.",
    links: [
      { kind: "watch", href: "https://www.youtube.com/watch?v=RQWpF2Gb-gU", featured: true, label: "3Blue1Brown: But what is quantum computing?", note: "Grover's algorithm drawn out, and why a quantum computer is not 'trying every answer at once'." },
      { kind: "read", href: "https://quantum.country", featured: true, label: "Quantum Country", note: "Essays by Andy Matuschak and Michael Nielsen with built-in review questions so it sticks." },
      { kind: "do", href: "https://quantum.cloud.ibm.com/composer", featured: true, label: "IBM Quantum Composer", note: "Drag gates onto a circuit in the browser and run it, no install." },
      { kind: "do", href: "https://algassert.com/quirk", label: "Quirk", note: "Fast drag-and-drop circuit simulator that shows the state after every gate." },
    ],
  },
  {
    title: "Going further",
    when: "Once you know what a gate and a circuit are.",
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
    when: "University level. Slow going, and that's normal.",
    links: [
      { kind: "read", href: "https://arxiv.org/abs/1907.09415", label: "Ronald de Wolf: Quantum Computing lecture notes", note: "Free, compact university course: algorithms, complexity, error correction." },
      { kind: "read", href: "https://www.preskill.caltech.edu/ph219/", label: "John Preskill: Caltech Ph219 notes", note: "The classic graduate notes on quantum information and computation." },
      { kind: "read", href: "https://quantumalgorithmzoo.org", label: "Quantum Algorithm Zoo", note: "Catalogue of known quantum algorithms and their speedups." },
      { kind: "read", href: "https://arxiv.org/list/quant-ph/new", label: "New papers on arXiv (quant-ph)", note: "Where research appears first, every weekday." },
      { kind: "read", href: "https://scottaaronson.blog/", label: "Shtetl-Optimized", note: "Aaronson's blog: sober takes on new quantum claims." },
    ],
  },
];
