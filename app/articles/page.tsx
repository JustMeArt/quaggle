import Link from "next/link";
import { articles } from "@/lib/articles";

export const metadata = { title: "Articles" };

export default function Articles() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Articles</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Short reads on the bigger picture, outside the courses.</p>
      <ul className="divide-y divide-border border-t border-foreground">
        {articles.map(({ slug, title, about, draft }) => (
          <li key={slug} className="py-4">
            <Link href={`/articles/${slug}`} className="font-semibold hover:underline">
              {title}
            </Link>
            {draft && <span className="ml-3 font-mono text-xs text-muted-foreground uppercase">coming soon</span>}
            <p className="text-sm text-muted-foreground">{about}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
