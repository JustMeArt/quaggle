import type { MDXComponents } from "mdx/types";
import { Question } from "@/app/ui/question";

const components: MDXComponents = { Question };

export function useMDXComponents(): MDXComponents {
  return components;
}
