import { lessonAnswers, mySolved } from "@/lib/progress";
import { cn } from "@/lib/utils";

// one pixel per question, filled when solved
export async function QuestionPixels({ course }: { course: string }) {
  const ids = Object.values(await lessonAnswers(course)).flatMap(Object.keys);
  const solved = await mySolved(course);
  const done = ids.filter((id) => solved.has(id)).length;

  return (
    <span className="flex items-center gap-0.5">
      {ids.map((id) => (
        <i key={id} aria-hidden className={`size-2 border border-muted-foreground ${solved.has(id) ? "bg-foreground" : ""}`} />
      ))}
      <span className="sr-only">{done} of {ids.length} questions solved</span>
    </span>
  );
}

// A lesson as a gate on its course's wire (lesson page), filled in once all its questions are solved.
// --gate is the colour behind it, --tile the course's colour, which marks the lesson you're in.
export function Gate({ n, here, done }: { n: number; here: boolean; done?: boolean }) {
  return (
    <span className={cn("grid size-8 shrink-0 place-items-center border-2 border-foreground font-mono sm:size-10", done ? "bg-foreground text-(--gate)" : here ? "bg-(--tile) text-cta-foreground" : "bg-(--gate) text-foreground", here && "outline-3 outline-offset-3 outline-foreground")}>
      {n}
      {done && <span className="sr-only"> done</span>}
    </span>
  );
}
export async function MyGate({ course, page, ...gate }: { course: string; page: string; n: number; here: boolean }) {
  const ids = Object.keys((await lessonAnswers(course))[page]);
  const solved = await mySolved(course);
  return <Gate {...gate} done={ids.length > 0 && ids.every((id) => solved.has(id))} />;
}
