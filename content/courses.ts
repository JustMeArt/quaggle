import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Every folder in content/ is a course, every N.mdx in it a lesson, in number order.
// Runs on the server only (fs), when this module loads.
const dir = path.join(process.cwd(), "content");

export const courses: Record<string, string[]> = Object.fromEntries(
  readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => [
      d.name,
      readdirSync(path.join(dir, d.name))
        .filter((f) => f.endsWith(".mdx"))
        .map((f) => f.slice(0, -4))
        .sort((a, b) => Number(a) - Number(b)),
    ]),
);

// lesson title = its first "# " line
export const titles: Record<string, Record<string, string>> = Object.fromEntries(
  Object.entries(courses).map(([course, pages]) => [
    course,
    Object.fromEntries(
      pages.map((p) => [p, readFileSync(path.join(dir, course, `${p}.mdx`), "utf8").match(/^# (.+)$/m)?.[1] ?? `Lesson ${p}`]),
    ),
  ]),
);

// "quantum-algorithms" → "Quantum algorithms"
export const courseName = (course: string) => course[0].toUpperCase() + course.slice(1).replaceAll("-", " ");

// what each course is, for the courses page; a course folder without an entry here still shows, just without text
// tile: its colour on the courses page and in its lessons
// headline: the big line on its home page tile and courses page band
export const courseInfo: Record<string, { category: string; about: string; needs: string; tile: string; headline?: string }> = {
  intro: {
    tile: "var(--mint)",
    headline: "Start from nothing",
    category: "Foundations",
    about: "What a qubit is, from nothing: bits, probability, amplitudes, measurement, gates, interference and entanglement. Every word explained the first time it shows up.",
    needs: "Nothing but everyday maths. Start here.",
  },
  qiskit: {
    tile: "var(--coral)",
    headline: "Write your first quantum program",
    category: "Programming",
    about: "From paper to code: install Python and Qiskit, build the Bell state, run it and read the counts.",
    needs: "The intro course.",
  },
  "quantum-algorithms": {
    tile: "var(--pale)",
    headline: "Ask once, know the answer",
    category: "Algorithms",
    about: "Dirac notation, phase and phase kickback, oracles, then your first two quantum algorithms, Deutsch–Jozsa and Bernstein–Vazirani, run in Qiskit.",
    needs: "The intro and Qiskit courses.",
  },
};

export const courseTile = (course: string) => courseInfo[course]?.tile ?? "var(--pale)";

// planned, no lessons yet: shown greyed out on the courses page
export const upcoming = [
  { name: "Noise and error correction", category: "Hardware", about: "Why real qubits make mistakes, and how many noisy qubits make one reliable logical qubit." },
];
