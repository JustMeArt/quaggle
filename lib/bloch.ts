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

export type GateName = keyof typeof gates;

// the same turns as an axis and an angle, so a gate can also be stopped on the way: u = 0 is the start, 1 the whole gate
const turns: Record<GateName, [Vec, number]> = {
  X: [[1, 0, 0], Math.PI],
  H: [[r, 0, r], Math.PI],
  Z: [[0, 0, 1], Math.PI],
  S: [[0, 0, 1], Math.PI / 2],
  T: [[0, 0, 1], Math.PI / 4],
};
export function turn(v: Vec, gate: GateName, u: number): Vec {
  const [k, angle] = turns[gate];
  const c = Math.cos(angle * u);
  const s = Math.sin(angle * u);
  const dot = v[0] * k[0] + v[1] * k[1] + v[2] * k[2];
  const cross = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  return v.map((x, i) => x * c + cross[i] * s + k[i] * dot * (1 - c)) as Vec;
}

// real a|0⟩ + b|1⟩ → point (y = 0: the front circle)
export const fromReal = (a: number, b: number): Vec => [2 * a * b, 0, a * a - b * b];

// point → a|0⟩ + b|1⟩. θ is the angle down from |0⟩, φ the phase (angle around z).
// a = cos(θ/2) stays real: multiplying both amplitudes by the same phase changes nothing you can measure.
// b = sin(θ/2)·(cos φ + i·sin φ)
export function amplitudes([x, y, z]: Vec) {
  const theta = Math.acos(Math.max(-1, Math.min(1, z)));
  // on the axis there is no phase; next to −180° rounding could flip the sign, so that's 180° too
  let phi = Math.hypot(x, y) < 1e-9 ? 0 : Math.atan2(y, x);
  if (phi < 1e-9 - Math.PI) phi = Math.PI;
  const s = Math.sin(theta / 2);
  const b: Complex = { re: s * Math.cos(phi), im: s * Math.sin(phi) };
  return { a: Math.cos(theta / 2), b, theta, phi };
}
