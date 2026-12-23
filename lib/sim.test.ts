import { expect, test } from "vitest";
import { applyGate, cnot, fmt, H, measure, qiskit, run, X, Z, zeros, type State } from "./sim";

const S = Math.SQRT1_2;
// toBeCloseTo per amplitude: 1/√2 · 1/√2 isn't exactly 0.5 in floating point
const near = (got: State, want: State) => {
  expect(got).toHaveLength(want.length);
  got.forEach((a, i) => expect(a).toBeCloseTo(want[i]));
};

test("H on q0 of |00⟩ (lesson 8)", () => {
  near(applyGate(zeros(2), 0, H), [S, S, 0, 0]);
});

test("CNOT 1→0 flips q0 when q1 is 1 (lesson 9)", () => {
  near(cnot([0, 0, 1, 0], 1, 0), [0, 0, 0, 1]); // |10⟩ → |11⟩
  near(cnot([0, 1, 0, 0], 1, 0), [0, 1, 0, 0]); // |01⟩: control 0, nothing happens
  near(cnot([0, 1, 0, 0], 0, 1), [0, 0, 0, 1]); // CNOT 0→1: |01⟩ → |11⟩
});

test("H then CNOT makes the Bell state (lesson 10)", () => {
  near(cnot(applyGate(zeros(2), 1, H), 1, 0), [S, 0, 0, S]);
});

test("H twice is nothing, H·Z·H is X", () => {
  near(applyGate(applyGate([1, 0], 0, H), 0, H), [1, 0]);
  near(applyGate(applyGate(applyGate([1, 0], 0, H), 0, Z), 0, H), applyGate([1, 0], 0, X));
});

test("three qubits: H on q2, CNOT 2→1, CNOT 1→0 leaves only |000⟩ and |111⟩", () => {
  near(cnot(cnot(applyGate(zeros(3), 2, H), 2, 1), 1, 0), [S, 0, 0, 0, 0, 0, 0, S]);
});

test("X on q2 of three gives |100⟩", () => {
  near(applyGate(zeros(3), 2, X), [0, 0, 0, 0, 1, 0, 0, 0]);
});

test("applyGate returns a new array, the old state stays", () => {
  const before = zeros(1);
  applyGate(before, 0, X);
  expect(before).toEqual([1, 0]);
});

test("fmt: 3 decimals, real minus, no -0", () => {
  expect(fmt(S)).toBe("0.707");
  expect(fmt(-S)).toBe("−0.707");
  expect(fmt(-1e-17)).toBe("0.000");
  expect(fmt(1)).toBe("1.000");
});

test("quantum-algorithms: kickback, Deutsch–Jozsa, Bernstein–Vazirani", () => {
  // q0 = |−⟩, q1 = |+⟩, CNOT 1→0, H on q1: q1 reads 1 (lesson 3)
  const minusPlus = applyGate(applyGate(applyGate(zeros(2), 0, X), 0, H), 1, H);
  near(applyGate(cnot(minusPlus, 1, 0), 1, H), [0, 0, S, -S]);
  // inputs q0, q1 in |+⟩, extra q2 in |−⟩, then oracle CNOTs, then H on the inputs
  const prep = applyGate(applyGate(applyGate(applyGate(zeros(3), 2, X), 2, H), 0, H), 1, H);
  const run = (controls: number[]) => applyGate(applyGate(controls.reduce((s, c) => cnot(s, c, 2), prep), 0, H), 1, H);
  near(run([]), [S, 0, 0, 0, -S, 0, 0, 0]); // constant: inputs read 00
  near(run([0, 1]), [0, 0, 0, S, 0, 0, 0, -S]); // balanced x0 ⊕ x1: 11
  near(run([1]), [0, 0, S, 0, 0, 0, -S, 0]); // s = 10
});

test("qiskit code for the Bell circuit matches the qiskit course", () => {
  const code = qiskit([{ name: "H", q: 1 }, { name: "CNOT", control: 1, target: 0 }], 2);
  expect(code).toContain("qc = QuantumCircuit(2)\nqc.h(1)\nqc.cx(1, 0)\n");
});

test("run + measure: a Bell pair only ever reads 00 or 11", () => {
  const bell = run([{ name: "H", q: 0 }, { name: "CNOT", control: 0, target: 1 }], 2);
  near(bell, [S, 0, 0, S]);
  expect([0, 0.49, 0.51, 0.999999, 1].map((r) => measure(bell, r))).toEqual([0, 0, 3, 3, 3]);
  // H twice leaves a tiny rounding rest on 1: never read
  expect(measure(run([{ name: "H", q: 0 }, { name: "H", q: 0 }], 1), 1)).toBe(0);
});
