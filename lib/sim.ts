// State-vector simulator, ported from QuantumComputing/c-sim/2qSim/main.c.
// A plain module: no "use client", no fs, no database. So it runs wherever it's imported:
// on the server when a page is prerendered, in the browser when someone presses a gate.
// Real amplitudes only (H, X, Z and CNOT never make complex numbers).

// state[i] is the amplitude of pattern i written in binary, qubit 0 = rightmost digit (Qiskit's order).
export type State = number[];
export type Matrix = [[number, number], [number, number]];

const S = Math.SQRT1_2; // 1/√2 ≈ 0.707
export const X: Matrix = [[0, 1], [1, 0]];
export const H: Matrix = [[S, S], [S, -S]];
export const Z: Matrix = [[1, 0], [0, -1]];

// |00…0⟩: amplitude 1 for the all-zero pattern
export const zeros = (n: number): State => Array.from({ length: 2 ** n }, (_, i) => (i === 0 ? 1 : 0));

// digit k of pattern i (C: (i / dist) % 2)
const bit = (i: number, k: number) => Math.floor(i / 2 ** k) % 2;

// The C applyGate for any number of qubits. Pairs up the patterns that differ only in qubit k
// and multiplies each pair (a, b) by the 2×2 matrix. Returns a new array instead of changing
// the old one: React only redraws when state is replaced, not mutated.
export function applyGate(state: State, k: number, m: Matrix): State {
  const out = [...state];
  const dist = 2 ** k;
  for (let i = 0; i < state.length; i++) {
    // only start a pair where qubit k is 0
    if (bit(i, k) === 0) {
      const a = state[i];
      const b = state[i + dist];
      out[i] = m[0][0] * a + m[0][1] * b;
      out[i + dist] = m[1][0] * a + m[1][1] * b;
    }
  }
  return out;
}

// CNOT: where the control is 1, X on the target, i.e. swap that pair (the C cnot10/cnot01, any qubits)
export function cnot(state: State, control: number, target: number): State {
  const out = [...state];
  const dist = 2 ** target;
  for (let i = 0; i < state.length; i++) {
    if (bit(i, control) === 1 && bit(i, target) === 0) {
      out[i] = state[i + dist];
      out[i + dist] = state[i];
    }
  }
  return out;
}

// at most 3 decimals like the lessons (0.707, 1, 0.6), real minus sign, no "-0"
// always 3 decimals, so numbers keep their width (same as the Bloch sphere)
export const fmt = (x: number) => (Math.abs(x) < 0.0005 ? 0 : x).toFixed(3).replace("-", "−");

// one placed gate in the circuit playground
export type Gate = { name: "H" | "X" | "Z"; q: number } | { name: "CNOT"; control: number; target: number };

// the whole simulation: start at |00…⟩ and apply the gates in order
const matrices = { H, X, Z };
export const run = (gates: Gate[], qubits: number): State =>
  gates.reduce((s, g) => (g.name === "CNOT" ? cnot(s, g.control, g.target) : applyGate(s, g.q, matrices[g.name])), zeros(qubits));

// One measurement: r is a random number from 0 to 1, the answer is the pattern it lands on.
// Patterns with probability 0 are skipped, so rounding can never pick one.
export function measure(state: State, r: number): number {
  let last = 0;
  for (let i = 0; i < state.length; i++) {
    const p = state[i] ** 2;
    if (p < 1e-9) continue;
    last = i;
    r -= p;
    if (r < 0) break;
  }
  return last;
}

// The same circuit as Qiskit code, in the style of the qiskit course (lesson 3), ready to paste into bell.py
export function qiskit(gates: Gate[], qubits: number): string {
  const lines = gates.map((g) => (g.name === "CNOT" ? `qc.cx(${g.control}, ${g.target})` : `qc.${g.name.toLowerCase()}(${g.q})`));
  return [
    "from qiskit import QuantumCircuit",
    "from qiskit.quantum_info import Statevector",
    "",
    `qc = QuantumCircuit(${qubits})`,
    ...lines,
    "",
    "print(qc)",
    "print(Statevector(qc))",
  ].join("\n");
}
