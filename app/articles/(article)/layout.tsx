import { ArticleFrame } from "@/app/ui/article-frame";

// articles: plain reading pages, styled by mdx-components.tsx like the lessons
export default function ArticleLayout({ children }: LayoutProps<"/articles">) {
  return <ArticleFrame>{children}</ArticleFrame>;
}
