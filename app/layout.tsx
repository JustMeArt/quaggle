import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { IBM_Plex_Mono, Silkscreen, Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const pixel = Silkscreen({ subsets: ["latin"], weight: "400", variable: "--font-pixel" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: "Quaggle",
  description: "Learn quantum computing from zero",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", sans.variable, pixel.variable, mono.variable)}>
      <body>
        <header className="border-b border-border">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
            <Link href="/" className="font-heading text-xl">Quaggle</Link>
            <Link href="/courses" className="font-mono text-xs tracking-widest uppercase underline-offset-4 hover:underline">Courses</Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
