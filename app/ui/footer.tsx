import Link from "next/link";

// IBM Learning-style footer: a few columns of links under a hard line
const columns = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "Courses" },
      { href: "/articles/what-is-a-quantum-computer", label: "What is a quantum computer?" },
    ],
  },
  {
    title: "Additional resources",
    links: [
      { href: "https://quantum.cloud.ibm.com/docs", label: "Qiskit documentation" },
      { href: "https://quantum.cloud.ibm.com/docs/en/tutorials", label: "Qiskit tutorials" },
      { href: "https://quantum.cloud.ibm.com/learning", label: "IBM Quantum Learning" },
      { href: "https://www.youtube.com/@qiskit", label: "Qiskit on YouTube" },
      { href: "https://arxiv.org/list/quant-ph/new", label: "New papers on arXiv" },
    ],
  },
  {
    title: "Project",
    links: [{ href: "https://github.com/JustMeArt/quaggle", label: "Quaggle on GitHub" }],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3">
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-3 font-mono text-xs font-semibold tracking-widest uppercase">{title}</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {links.map(({ href, label }) => (
                <li key={href}>
                  {href.startsWith("/") ? (
                    <Link href={href} className="hover:text-foreground hover:underline">{label}</Link>
                  ) : (
                    <a href={href} className="hover:text-foreground hover:underline">
                      {label} <span aria-hidden>↗</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto max-w-5xl px-4 pb-8 font-mono text-xs text-muted-foreground">
        Quaggle · learn quantum computing from zero
      </p>
    </footer>
  );
}
