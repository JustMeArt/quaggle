import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { IBM_Plex_Mono, IBM_Plex_Sans, Silkscreen } from "next/font/google";
import { cn } from "@/lib/utils";
import { AuthButton } from "@/app/ui/auth-button";
import { Footer } from "@/app/ui/footer";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--font-sans" });
const pixel = Silkscreen({ subsets: ["latin"], weight: "400", variable: "--font-pixel" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  // pages set their own title, e.g. "Courses" becomes "Courses · Quaggle"
  title: { default: "Quaggle", template: "%s · Quaggle" },
  description: "Learn quantum computing from zero",
};

const nav = "flex h-13 shrink-0 items-center text-sm hover:shadow-[inset_0_-3px_var(--primary)]";
const links = [["/courses", "Courses"], ["/articles", "Articles"], ["/playground", "Playground"], ["/glossary", "Glossary"], ["/resources", "Resources"]];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", sans.variable, pixel.variable, mono.variable)}>
      {/* flex column: short pages still push the footer to the bottom */}
      <body className="flex min-h-dvh flex-col">
        <header className="border-b border-foreground">
          {/* phones: links get their own row under logo + sign-in, sideways scroll if they don't fit */}
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 sm:flex-nowrap sm:gap-x-8">
            <Link href="/" className="flex h-13 items-center gap-2 font-pixel text-xl">
              {/* pixel qubit mark, 7x7 */}
              <svg viewBox="0 0 7 7" className="size-5" shapeRendering="crispEdges" fill="currentColor" aria-hidden>
                <path d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM3 1h1v3H3zM4 2h1v1H4z" />
              </svg>
              Quaggle
            </Link>
            <nav className="order-last -mx-4 flex w-[calc(100%+2rem)] gap-5 overflow-x-auto border-t border-border px-4 sm:order-none sm:mx-0 sm:w-auto sm:border-0 sm:px-0">
              {links.map(([href, label]) => <Link key={href} href={href} className={nav}>{label}</Link>)}
            </nav>
            <div className="ml-auto">
              <AuthButton />
            </div>
          </div>
        </header>
        {/* a plain div stretches full width; the pages' own <main mx-auto> would shrink as flex items */}
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
