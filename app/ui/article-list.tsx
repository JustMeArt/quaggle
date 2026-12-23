"use client";

import { useState } from "react";
import { areaTile, BigStory, Story } from "@/app/ui/story";
import { articles, type Article } from "@/lib/articles";
import { cn } from "@/lib/utils";

const areas = Object.keys(areaTile) as Article["area"][];

// /articles: the first article big, the rest three in a row; the buttons narrow both down to one area
export function ArticleList() {
  const [only, setOnly] = useState<Article["area"] | null>(null);
  const [lead, ...rest] = articles.filter((a) => !only || a.area === only);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-12 pb-10 lg:pt-18">
        <div>
          <h1 className="text-5xl leading-[1.12] font-light tracking-tight sm:text-7xl">Articles</h1>
          <p className="mt-4 text-lg text-muted-foreground">Short reads on the bigger picture, outside the courses.</p>
        </div>
        <div role="group" aria-label="Show one area" className="flex flex-wrap gap-2">
          {[null, ...areas].map((area) => (
            <button
              key={area}
              type="button"
              aria-pressed={area === only}
              onClick={() => setOnly(area)}
              className={cn(
                "min-h-11 cursor-pointer border px-4 hover:border-current aria-pressed:border-transparent aria-pressed:font-semibold",
                area === only && (area ? `on-tile ${areaTile[area]}` : "bg-foreground text-background"),
              )}
            >
              {area ?? "All"}
            </button>
          ))}
        </div>
      </div>
      {lead && <BigStory article={lead} />}
      <div className="grid gap-x-6 gap-y-12 pt-14 pb-16 sm:grid-cols-2 sm:pb-28 lg:grid-cols-3">
        {rest.map((a) => <Story key={a.slug} article={a} about />)}
      </div>
    </>
  );
}
