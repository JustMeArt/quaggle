// The articles, in reading order. Each slug has a page at app/articles/(article)/<slug>/page.mdx.
// The page is only the text: title, area and picture come from here (<ArticleFrame>, drawings in app/ui/story.tsx), so no "# " line in it.
// draft: nothing written yet, the frame says so and the lists show "Coming soon".
export type Article = { slug: string; title: string; area: "Basics" | "Hardware" | "Research"; about: string; draft?: boolean };

export const articles: Article[] = [
  { slug: "what-is-a-quantum-computer", title: "What is a quantum computer?", area: "Basics", about: "What it is, what it isn't, and what it's good for.", draft: true },
  { slug: "picturing-a-qubit", title: "Ways to picture a qubit", area: "Basics", about: "Amplitudes, the Bloch sphere, arrows and coins: what each picture shows and hides.", draft: true },
  { slug: "physical-vs-logical-qubits", title: "Physical vs logical qubits", area: "Hardware", about: "Why it takes many noisy qubits to make one reliable one.", draft: true },
  { slug: "simulator-vs-real-hardware", title: "Simulator vs real hardware", area: "Hardware", about: "What changes when your circuit leaves your laptop: noise, queues and limits.", draft: true },
  { slug: "hardware-platforms", title: "Hardware platforms", area: "Hardware", about: "Superconducting circuits, trapped ions, neutral atoms, photons: how qubits are built.", draft: true },
  { slug: "where-things-stand", title: "Where things stand", area: "Research", about: "What quantum computers can do today, dated so it can age honestly.", draft: true },
  { slug: "how-to-read-a-quantum-paper", title: "How to read a quantum paper", area: "Research", about: "A way through a research paper, with a walk through one real one.", draft: true },
];
