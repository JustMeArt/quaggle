import { ArticleList } from "@/app/ui/article-list";

export const metadata = { title: "Articles" };

export default function Articles() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <ArticleList />
    </main>
  );
}
