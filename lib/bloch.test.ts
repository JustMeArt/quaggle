import { expect, test } from "vitest";
import { amplitudes, fromReal, type GateName, gates, turn, type Vec } from "./bloch";

const { X, H, Z, S, T } = gates;
const near = (got: Vec, want: Vec) => got.forEach((c, i) => expect(c).toBeCloseTo(want[i]));
const r = Math.SQRT1_2;

test("gates move the basis points like the lessons say", () => {
  near(X([0, 0, 1]), [0, 0, -1]); // |0⟩ → |1⟩
  near(H([0, 0, 1]), [1, 0, 0]); // |0⟩ → |+⟩
  near(Z([1, 0, 0]), [-1, 0, 0]); // |+⟩ → |−⟩
  near(S([1, 0, 0]), [0, 1, 0]); // |+⟩ → |+i⟩
  near(T(T([1, 0, 0])), S([1, 0, 0])); // T twice is S
  near(S(S([0.6, 0.48, 0.64])), Z([0.6, 0.48, 0.64])); // S twice is Z
  near(H(H([0.6, 0.48, 0.64])), [0.6, 0.48, 0.64]); // H twice is nothing
});

test("amplitudes of known points", () => {
  const plusI = amplitudes([0, 1, 0]); // (|0⟩ + i|1⟩)/√2
  expect(plusI.a).toBeCloseTo(r);
  expect(plusI.b.re).toBeCloseTo(0);
  expect(plusI.b.im).toBeCloseTo(r);

  const minus = amplitudes(fromReal(r, -r)); // |−⟩: b real and negative
  expect(minus.b.re).toBeCloseTo(-r);
  expect(minus.b.im).toBeCloseTo(0);

  const lesson3 = amplitudes(fromReal(0.6, 0.8));
  expect(lesson3.a).toBeCloseTo(0.6);
  expect(lesson3.b.re).toBeCloseTo(0.8);
});

test("turn: a whole turn is the gate, half of S is T, nothing at 0", () => {
  const v: Vec = [0.6, 0.48, 0.64];
  for (const g of Object.keys(gates) as GateName[]) {
    near(turn(v, g, 1), gates[g](v));
    near(turn(v, g, 0), v);
  }
  near(turn(v, "S", 0.5), T(v));
});

test("phase doesn't jump from rounding: 0 at the poles, 180° at |−⟩", () => {
  expect(amplitudes([-1e-17, 1e-17, 1]).phi).toBe(0);
  expect(amplitudes([-1, -1e-16, 0]).phi).toBe(Math.PI);
});
