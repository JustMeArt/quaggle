import type { MDXComponents } from "mdx/types";
import { Question } from "@/app/ui/question";

const components: MDXComponents = {
  Question,
  h1: (props) => <h1 className="mb-6 font-heading text-3xl sm:text-5xl" {...props} />,
  h2: (props) => <h2 className="mt-12 mb-4 border-b border-border pb-2 font-mono text-sm font-semibold tracking-widest uppercase" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
