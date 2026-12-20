// One qubit as a point (x, y, z) on the Bloch sphere, radius 1.
// z: |0⟩ on top, |1⟩ at the bottom. x: |+⟩ / |−⟩. y: |+i⟩ / |−i⟩.
// Every one-qubit gate is a turn of the sphere, so gates here move the point instead of multiplying amplitudes.
export type Vec = [number, number, number];
export type Complex = { re: number; im: number };

const r = Math.SQRT1_2;
export const gates = {
  X: ([x, y, z]: Vec): Vec => [x, -y, -z], // half turn around x
  H: ([x, y, z]: Vec): Vec => [z, -y, x], // half turn around the line between x and z
  Z: ([x, y, z]: Vec): Vec => [-x, -y, z], // half turn around z
  S: ([x, y, z]: Vec): Vec => [-y, x, z], // quarter turn around z: phase +90°
  T: ([x, y, z]: Vec): Vec => [r * (x - y), r * (x + y), z], // eighth turn around z: phase +45°
};

// real a|0⟩ + b|1⟩ → point (y = 0: the front circle)
export const fromReal = (a: number, b: number): Vec => [2 * a * b, 0, a * a - b * b];

// point → a|0⟩ + b|1⟩. θ is the angle down from |0⟩, φ the phase (angle around z).
// a = cos(θ/2) stays real: multiplying both amplitudes by the same phase changes nothing you can measure.
// b = sin(θ/2)·(cos φ + i·sin φ)
export function amplitudes([x, y, z]: Vec) {
  const theta = Math.acos(Math.max(-1, Math.min(1, z)));
  const phi = Math.atan2(y, x);
  const s = Math.sin(theta / 2);
  const b: Complex = { re: s * Math.cos(phi), im: s * Math.sin(phi) };
  return { a: Math.cos(theta / 2), b, theta, phi };
}
