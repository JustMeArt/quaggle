import { isValidElement, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { Circuit } from "@/app/ui/circuit";
import { CodeWindow } from "@/app/ui/code-window";
import { Question } from "@/app/ui/question";
import { Qubit } from "@/app/ui/qubit";
import { boldTerm } from "@/lib/glossary";
import { cn } from "@/lib/utils";

// the plain text inside a heading, for its id ("Amplitudes and `a`" -> "amplitudes-and-a")
// ponytail: two ## headings with the same text get the same id; number them if that ever happens
const text = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number" ? String(n)
  : Array.isArray(n) ? n.map(text).join("")
  : isValidElement<{ children?: ReactNode }>(n) ? text(n.props.children)
  : "";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// width: the column around the content sets it (lesson page, article layout), so text, code and widgets end at one edge
const components: MDXComponents = {
  Circuit,
  Question,
  Qubit,
  h1: () => null, // the title sits in the colour band above the text
  h2: (props) => <h2 id={slug(text(props.children))} className="mt-14 mb-4 scroll-mt-8 text-3xl leading-tight font-light tracking-tight text-balance" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 text-lg font-semibold" {...props} />,
  h4: (props) => <h4 className="mt-6 mb-2 font-mono text-sm font-semibold" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed" {...props} />,
  a: (props) => <a className="underline underline-offset-4 hover:text-link" {...props} />,
  // mint only for glossary terms, linked to their entry; their id is where /glossary links jump to, outlined there (:target)
  // ponytail: a term bolded twice in one lesson gives two equal ids, the first wins; fine while links only need the first
  strong: (props) => {
    const term = boldTerm(text(props.children));
    return term
      ? (
        <strong id={`term-${term}`} className="scroll-mt-8 bg-highlight px-1 font-semibold text-highlight-foreground target:outline-2 target:outline-offset-2 target:outline-link">
          {/* to its glossary entry, which opens there (example, builds on); plain <a> like the glossary's links back */}
          <a href={`/glossary#${term}`} className="decoration-dotted underline-offset-4 hover:underline">{props.children}</a>
        </strong>
      )
      : <strong className="font-semibold" {...props} />;
  },
  code: (props) => <code className="bg-muted px-1 font-mono text-sm" {...props} />,
  // ```python and ```bash (coloured by Shiki, which adds the language as a class) get a code window;
  // plain ``` blocks are worked calculations or output: a light box, the inner <code> drops its own background
  pre: ({ className, children, ...props }) => {
    const lang = isValidElement<{ className?: string }>(children) && children.props.className?.match(/language-(\w+)/)?.[1];
    return lang ? (
      <CodeWindow title={lang === "bash" ? "Terminal" : lang[0].toUpperCase() + lang.slice(1)} code={text(children).trimEnd()} className="shiki my-6 [&_code]:bg-transparent [&_code]:p-0">{children}</CodeWindow>
    ) : (
      <pre className={cn("my-6 overflow-x-auto bg-muted px-5 py-4 font-mono text-[15px] leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[length:inherit]", className)} {...props}>{children}</pre>
    );
  },
  ul: (props) => <ul className="my-4 list-disc space-y-1.5 pl-6 leading-relaxed [&_ol]:my-1.5 [&_ul]:my-1.5" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-1.5 pl-6 leading-relaxed [&_ol]:my-1.5 [&_ul]:my-1.5" {...props} />,
  // wide tables scroll inside their own box instead of the page
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-foreground px-3 py-1.5 text-left font-mono text-xs font-semibold tracking-widest uppercase" {...props} />,
  td: (props) => <td className="border-b border-border px-3 py-1.5" {...props} />,
  // "what this hides" notes
  blockquote: (props) => <blockquote className="my-7 bg-muted px-5 py-3 [&_p]:my-2" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
