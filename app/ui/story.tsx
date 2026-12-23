import type { ReactNode } from "react";
import Link from "next/link";
import { Bench, Grid, Kinds, Paper, Steps, Waves, Ways } from "@/app/ui/home-art";
import type { Article } from "@/lib/articles";
import { cn } from "@/lib/utils";

// How articles look as links, on the home page and in /articles. The area picks the colour, the slug the drawing.
export const areaTile: Record<Article["area"], string> = { Basics: "bg-mint", Hardware: "bg-coral", Research: "bg-pale" };

const art: Record<string, ReactNode> = {
  "what-is-a-quantum-computer": <Waves />,
  "picturing-a-qubit": <Ways />,
  "physical-vs-logical-qubits": <Grid />,
  "simulator-vs-real-hardware": <Bench />,
  "hardware-platforms": <Kinds />,
  "where-things-stand": <Steps />,
  "how-to-read-a-quantum-paper": <Paper />,
};

// an article without a drawing still gets its colour
export const Picture = ({ article, className }: { article: Article; className?: string }) => (
  <div className={cn("on-tile overflow-hidden", areaTile[article.area], className)}>{art[article.slug] ?? <div className="aspect-[400/210]" />}</div>
);

export const Meta = ({ article, className }: { article: Article; className?: string }) => (
  <p className={cn("flex gap-4 text-sm", className)}>
    <span className="font-semibold">{article.area}</span>
    {article.draft && <span className="text-muted-foreground">Coming soon</span>}
  </p>
);

const zoom = "[&_svg]:transition-transform [&_svg]:duration-500 motion-safe:group-hover:[&_svg]:scale-[1.035]";
const underline = "group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4";

// picture, area, headline; big: the larger headline (home page lead)
export function Story({ article, big = false, about = big }: { article: Article; big?: boolean; about?: boolean }) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <Picture article={article} className={cn("mb-4", zoom)} />
      <Meta article={article} className="mb-2" />
      <h3 className={cn("text-balance", underline, big ? "text-3xl leading-tight font-light sm:text-4xl" : "text-xl leading-snug")}>{article.title}</h3>
      {about && <p className={cn("max-w-[56ch] text-muted-foreground", big ? "mt-3" : "mt-2")}>{article.about}</p>}
    </Link>
  );
}

// the lead story of /articles: one full-width tile, moving picture on the left
export function BigStory({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}`} className={cn("on-tile group grid lg:grid-cols-[1.75fr_1fr]", areaTile[article.area])}>
      <Picture article={article} className="ripples lg:[&_svg]:h-full lg:[&_svg]:min-h-100" />
      <div className="flex flex-col p-5 lg:p-8">
        <Meta article={article} />
        <h2 className={cn("mt-auto pt-5 text-3xl leading-[1.12] font-light tracking-tight text-balance lg:pt-12 lg:text-[2.75rem]", underline)}>{article.title}</h2>
        <p className="mt-4 text-lg">{article.about}</p>
      </div>
    </Link>
  );
}
