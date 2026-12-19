// The articles, in reading order. Each slug has a page at app/articles/(article)/<slug>/page.mdx.
// draft: still a placeholder, shown as "coming soon" on the index.
export const articles: { slug: string; title: string; about: string; draft?: boolean }[] = [
  { slug: "what-is-a-quantum-computer", title: "What is a quantum computer?", about: "What it is, what it isn't, and what it's good for.", draft: true },
  { slug: "picturing-a-qubit", title: "Ways to picture a qubit", about: "Amplitudes, the Bloch sphere, arrows and coins: what each picture shows and hides.", draft: true },
  { slug: "physical-vs-logical-qubits", title: "Physical vs logical qubits", about: "Why it takes many noisy qubits to make one reliable one.", draft: true },
  { slug: "simulator-vs-real-hardware", title: "Simulator vs real hardware", about: "What changes when your circuit leaves your laptop: noise, queues and limits.", draft: true },
  { slug: "hardware-platforms", title: "Hardware platforms", about: "Superconducting circuits, trapped ions, neutral atoms, photons: how qubits are built.", draft: true },
  { slug: "where-things-stand", title: "Where things stand", about: "What quantum computers can do today, dated so it can age honestly.", draft: true },
  { slug: "how-to-read-a-quantum-paper", title: "How to read a quantum paper", about: "A way through a research paper, with a walk through one real one.", draft: true },
];
