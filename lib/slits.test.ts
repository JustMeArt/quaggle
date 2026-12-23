import { expect, test } from "vitest";
import { chance, land } from "./slits";

const dark = Math.PI / 2 / 22; // first gap next to the middle stripe

test("the gap between stripes is dark with two slits, bright with one", () => {
  expect(chance(0, true)).toBe(1);
  expect(chance(dark, true)).toBeCloseTo(0);
  expect(chance(dark, false)).toBeGreaterThan(0.9);
});

test("dots land on the screen and avoid the gap only while both slits are open", () => {
  const inGap = (two: boolean) => Array.from({ length: 4000 }, () => land(two)).filter((u) => Math.abs(u) <= 1 && Math.abs(u - dark) < 0.01).length;
  expect(inGap(true)).toBeLessThan(inGap(false) / 3);
});
