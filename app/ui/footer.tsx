import { courseName } from "@/content/courses";
import { facts } from "@/lib/facts";
import { FooterLink } from "@/app/ui/footer-link";
import { Fact } from "@/app/ui/fact";

const columns = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "Courses" },
      { href: "/articles", label: "Articles" },
      { href: "/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Try",
    links: [
      { href: "/playground", label: "Playground" },
      { href: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Project",
    links: [{ href: "https://github.com/JustMeArt/quaggle", label: "GitHub" }],
  },
];

// "/courses/intro/8" → "Intro, lesson 8"
const rows = facts.map(({ text, href }) => {
  const [, , course, page] = href.split("/");
  return { text, href, label: `${courseName(course)}, lesson ${page}` };
});

const link = "inline-block py-1 text-[26px] leading-tight font-light tracking-tight decoration-1 underline-offset-5 hover:underline";

// design/mockup/footer.html: a random fact on a pale strip (it keeps a green end of the page above apart from the green here),
// then the page closes in deep green with the links and the name in big pixel letters
export function Footer() {
  return (
    <footer className="print:hidden">
      <div className="on-tile bg-pale">
        <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-3 px-4 py-11 md:grid-cols-[1fr_3fr]">
          <h2 className="text-[15px]">Did you know?</h2>
          <Fact facts={rows} />
        </div>
      </div>
      <div className="on-blueprint">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-7">
          <div className="mb-12 grid gap-x-10 gap-y-9 sm:grid-cols-[1.5fr_1.5fr_1fr]">
            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h2 className="mb-3 text-[15px] text-muted-foreground">{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      {href.startsWith("/") ? (
                        <FooterLink href={href} className={link}>{label}</FooterLink>
                      ) : (
                        <a href={href} className={link}>
                          {label} <span aria-hidden>↗</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <p className="mb-5 text-[15px] text-muted-foreground">Learn quantum computing from zero.</p>
          {/* the viewBox cuts off the font's own margins, so the name runs from edge to edge */}
          <svg viewBox="28 20 1063 152" className="w-full fill-mint font-pixel" aria-hidden>
            <text y="150" fontSize="200" textLength="1120" lengthAdjust="spacingAndGlyphs">Quaggle</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
