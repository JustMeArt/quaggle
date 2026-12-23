import { Code, FileText, Play } from "lucide-react";
import { levels } from "@/lib/resources";
import { FooterLink } from "@/app/ui/footer-link";
import { Fact } from "@/app/ui/fact";

// watch / read / do, also used on /resources
export const icons = { watch: Play, read: FileText, do: Code };
const featured = levels.flatMap((l) => l.links).filter((l) => l.featured);

const columns = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "Courses" },
      { href: "/articles", label: "Articles" },
      { href: "/playground", label: "Playground" },
      { href: "/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Project",
    links: [{ href: "https://github.com/JustMeArt/quaggle", label: "Quaggle on GitHub" }],
  },
];

const label = "mb-3 font-mono text-xs font-semibold tracking-widest uppercase";

// IBM Learning-style footer: a blueprint band that invites you to build (with a random fact), then resource tiles and link columns
export function Footer() {
  return (
    <footer>
      <div className="blueprint-grid">
        {/* not on the home page (data-home), which has its own big playground band */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-8 in-[body:has([data-home])]:hidden">
          <div>
            <p className="text-2xl font-light">Build circuits</p>
            <FooterLink href="/playground" className="mt-2 inline-block text-blueprint-muted hover:text-blueprint-foreground hover:underline">
              Open the playground <span aria-hidden>→</span>
            </FooterLink>
          </div>
          <CircuitDrawing />
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-5">
          <div className="border-t border-blueprint-muted/40 pt-5 in-[body:has([data-home])]:border-0">
            <Fact />
          </div>
        </div>
      </div>

      <div className="border-t border-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[2fr_1fr_1fr]">
          <section aria-label="Additional resources">
            <h2 className={label}>Additional resources</h2>
            <ul className="space-y-4">
              {featured.map(({ kind, href, label, note }) => {
                const Icon = icons[kind];
                return (
                  <li key={href}>
                    <a href={href} className="group flex gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold group-hover:underline">
                          {label} <span aria-hidden>↗</span>
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          <span className="capitalize">{kind}</span> · {note}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <FooterLink href="/resources" className="mt-5 inline-block text-sm text-link hover:underline">
              All resources <span aria-hidden>→</span>
            </FooterLink>
          </section>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className={label}>{title}</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    {href.startsWith("/") ? (
                      <FooterLink href={href} className="hover:text-foreground hover:underline">{label}</FooterLink>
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
        <p className="mx-auto max-w-6xl px-4 pb-8 font-mono text-xs text-muted-foreground">
          Quaggle · learn quantum computing from zero
        </p>
      </div>
    </footer>
  );
}

// decoration: a Bell-state circuit (H, then CNOT) plus a few more gates, drawn in blueprint ink
function CircuitDrawing() {
  const gates = [
    { x: 40, y: 20, t: "H" },
    { x: 160, y: 60, t: "X" },
    { x: 220, y: 20, t: "Z" },
    { x: 280, y: 60, t: "H" },
  ];
  return (
    <svg viewBox="0 0 340 80" className="hidden h-20 shrink-0 sm:block" aria-hidden>
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <line x1="0" y1="20" x2="340" y2="20" />
        <line x1="0" y1="60" x2="340" y2="60" />
        {/* CNOT: control dot on q0, ⊕ on q1 */}
        <line x1="100" y1="20" x2="100" y2="72" />
        <circle cx="100" cy="60" r="12" />
      </g>
      <circle cx="100" cy="20" r="5" fill="currentColor" />
      {gates.map(({ x, y, t }) => (
        <g key={x}>
          <rect x={x - 14} y={y - 14} width="28" height="28" className="fill-blueprint stroke-current" strokeWidth="2" />
          <text x={x} y={y + 5} textAnchor="middle" className="fill-current font-mono text-sm">{t}</text>
        </g>
      ))}
    </svg>
  );
}
