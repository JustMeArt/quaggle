import Link from "next/link";
import { OnThisPage } from "@/app/ui/on-this-page";
import { ArticleCrumb } from "@/app/ui/article-crumb";

// articles: plain reading pages, styled by mdx-components.tsx like the lessons
// reading column max 42rem (same as lessons), "On this page" list in the space to its right on wide screens
export default function ArticleLayout({ children }: LayoutProps<"/articles">) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <ArticleCrumb />
      <div className="grid gap-8 border-t border-foreground pt-6 lg:grid-cols-[minmax(0,42rem)_1fr]">
        <article className="min-w-0">{children}</article>
        <aside className="hidden lg:block lg:border-l lg:border-border lg:pl-6">
          <OnThisPage />
        </aside>
      </div>
      <p className="mt-12 border-t border-border pt-6 text-sm">
        Want to go deeper? <Link href="/courses" className="underline underline-offset-4">Start a course</Link>.
      </p>
    </main>
  );
}
