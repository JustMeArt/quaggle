"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { articles } from "@/lib/articles";

// "ARTICLES / <title>": the breadcrumb style every page inside another one uses (see lesson pages)
// client: the article layout can't see which article it wraps, the URL can
export function ArticleCrumb() {
  const slug = usePathname().split("/")[2];
  const title = articles.find((a) => a.slug === slug)?.title;
  return (
    <p className="mb-5 font-mono text-xs font-semibold tracking-widest uppercase">
      <Link href="/articles" className="underline underline-offset-4">Articles</Link>
      {title && <> / {title}</>}
    </p>
  );
}
