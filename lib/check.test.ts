import { expect, test } from "vitest";
import { isCorrect } from "./check";

test("case and outer spaces don't count", () => {
  expect(isCorrect(" H ", "h")).toBe(true);
  expect(isCorrect("Qiskit", "qiskit")).toBe(true);
});

test("anything else does", () => {
  expect(isCorrect("0.640", "0.64")).toBe(false);
  expect(isCorrect("0 0", "00")).toBe(false);
  expect(isCorrect("", "1")).toBe(false);
});
