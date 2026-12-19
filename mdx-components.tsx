import type { MDXComponents } from "mdx/types";
import { Question } from "@/app/ui/question";

// lessons = brutalist docs: thin headline, mono section heads with a hard line, highlighter for key terms
const components: MDXComponents = {
  Question,
  h1: (props) => <h1 className="mb-6 text-3xl font-light sm:text-4xl" {...props} />,
  h2: (props) => <h2 className="mt-12 mb-4 border-b border-foreground pb-1.5 font-mono text-sm font-semibold tracking-widest uppercase" {...props} />,
  p: (props) => <p className="my-4 max-w-[65ch] leading-relaxed" {...props} />,
  strong: (props) => <strong className="bg-highlight px-1 font-semibold text-highlight-foreground" {...props} />,
  code: (props) => <code className="bg-muted px-1 font-mono text-sm" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
