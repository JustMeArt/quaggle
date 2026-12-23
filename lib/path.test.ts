import { expect, test } from "vitest";
import { isDone, nextUp } from "./path";

const steps = (...solved: number[]) => solved.map((n, i) => ({ course: "c", page: String(i + 1), title: "", total: 2, solved: n }));
const next = (...solved: number[]) => nextUp(steps(...solved))?.page;

test("next lesson: the first, the half-finished one, the one after, a skipped one, none", () => {
  expect(next(0, 0, 0)).toBe("1");
  expect(next(2, 1, 0)).toBe("2");
  expect(next(2, 2, 0)).toBe("3");
  expect(next(0, 2, 0)).toBe("3");
  expect(next(0, 2, 2)).toBe("1");
  expect(next(2, 2, 2)).toBeUndefined();
});

test("a lesson without questions is never done and never next", () => {
  const [a, b] = steps(0, 0);
  expect(isDone({ ...a, total: 0 })).toBe(false);
  expect(nextUp([{ ...a, total: 0 }, b])?.page).toBe("2");
});
