// Where a visitor stands: `solved` of the lesson's `total` questions.
export type Step = { course: string; page: string; title: string; total: number; solved: number };

const open = (s: Step) => s.solved < s.total;
export const isDone = (s: Step) => s.total > 0 && !open(s);

// The lesson to go on with: from the furthest one they answered something in, the first with open questions,
// then any they skipped before it. undefined = everything solved.
export function nextUp(steps: Step[]) {
  const furthest = Math.max(0, steps.findLastIndex((s) => s.solved > 0));
  return steps.slice(furthest).find(open) ?? steps.find(open);
}
