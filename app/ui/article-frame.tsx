"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OnThisPage } from "@/app/ui/on-this-page";
import { areaTile, Meta, Picture, Story } from "@/app/ui/story";
import { buttonVariants } from "@/components/ui/button";
import { articles } from "@/lib/articles";
import { cn } from "@/lib/utils";

// Everything around an article's text: the band in its area's colour, "On this page", two more to read.
// client: the article layout can't see which article it wraps, the URL can
export function ArticleFrame({ children }: { children: ReactNode }) {
  const slug = usePathname().split("/")[2];
  const i = articles.findIndex((a) => a.slug === slug);
  const article = articles[i];
  if (!article) return <main>{children}</main>;
  const more = [1, 2].map((n) => articles[(i + n) % articles.length]);

  return (
    <main>
      <div className={cn("on-tile", areaTile[article.area])}>
        <div className="mx-auto max-w-6xl px-4 pt-7">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase">
            <Link href="/articles" className="underline underline-offset-4">Articles</Link> / {article.area}
          </p>
          <div className="grid items-end gap-x-14 md:grid-cols-[1.15fr_1fr]">
            <div className="pt-10 pb-6 md:pb-14">
              <h1 className="text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.12] font-light tracking-tight text-balance">{article.title}</h1>
              <p className="mt-5 max-w-[36ch] text-xl">{article.about}</p>
              <Meta article={article} className="mt-7" />
            </div>
            <Picture article={article} />
          </div>
        </div>
      </div>

      {article.draft ? (
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-xl">This article is still being written.</p>
          <p className="mt-4 mb-7">Until it&apos;s ready, the intro course explains what a qubit is, step by step.</p>
          <Link href="/courses/intro/1" className={cn(buttonVariants({ variant: "cta" }), "h-13 gap-7 px-5 text-base")}>
            Start with Intro <span aria-hidden>→</span>
          </Link>
        </div>
      ) : (
        // reading column max 42rem (same as lessons), the list in the space to its right on wide screens;
        // from 1536px the column is centred, the list goes to its left and the pictures to its right (article-figures.tsx)
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[minmax(0,42rem)_1fr] 2xl:flow-root 2xl:max-w-2xl 2xl:px-0">
          <article className="min-w-0 text-[1.0625rem] [&>p:first-child]:mt-0 [&>p:first-child]:text-xl">{children}</article>
          <aside className="hidden lg:block lg:border-l lg:border-border lg:pl-6 2xl:absolute 2xl:inset-y-14 2xl:right-full 2xl:mr-12 2xl:w-64 2xl:border-l-0 2xl:pl-0">
            <OnThisPage />
          </aside>
        </div>
      )}

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:pb-28">
        <h2 className="mb-7 border-t border-foreground pt-7 text-3xl font-light tracking-tight sm:text-4xl">Keep reading</h2>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {more.map((a) => <Story key={a.slug} article={a} about />)}
        </div>
      </section>
    </main>
  );
}
