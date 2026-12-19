import Link from "next/link";
import { SectionLabel } from "@/app/ui/section";

// articles: plain reading pages, styled by mdx-components.tsx like the lessons
export default function ArticleLayout({ children }: LayoutProps<"/articles">) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <SectionLabel n={1}>Article</SectionLabel>
      <article className="border-t border-foreground pt-6">{children}</article>
      <p className="mt-12 border-t border-border pt-6 text-sm">
        Want to go deeper? <Link href="/courses" className="underline underline-offset-4">Start a course</Link>.
      </p>
    </main>
  );
}
