import { SectionLabel } from "@/app/ui/section";
import { icons } from "@/app/ui/footer";
import { levels } from "@/lib/resources";

export const metadata = { title: "Resources" };

export default function Resources() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-4 text-4xl font-light sm:text-5xl">Resources</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">Good things to watch, read and do outside Quaggle, easiest first.</p>
      {levels.map(({ title, links }, i) => (
        <section key={title} className="mb-12 border-t border-foreground pt-10">
          <SectionLabel n={i + 1}>{title}</SectionLabel>
          <ul className="divide-y divide-border">
            {links.map(({ kind, href, label, note }) => {
              const Icon = icons[kind];
              return (
                <li key={href} className="flex gap-4 py-4">
                  {/* same icons as the footer's resource tiles */}
                  <span className="flex size-11 shrink-0 items-center justify-center bg-primary text-primary-foreground" title={kind}>
                    <Icon className="size-5" aria-hidden />
                    <span className="sr-only">{kind}</span>
                  </span>
                  <div>
                    <a href={href} className="font-semibold hover:underline">
                      {label} <span aria-hidden>↗</span>
                    </a>
                    <p className="text-sm text-muted-foreground">{note}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
