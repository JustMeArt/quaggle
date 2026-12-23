// The double-slit experiment behind the home page dots.
// u: place on the screen, -1 (left edge) to 1 (right edge). Result: how likely a dot lands there, 0 to 1.
// One slit gives a single wide hump, sinc². Two slits interfere: the same hump cut into stripes by cos².
export function chance(u: number, two: boolean) {
  const x = u * 4.4;
  const hump = x ? Math.sin(x) / x : 1;
  return hump * hump * (two ? Math.cos(u * 22) ** 2 : 1);
}

// where one dot lands: pick a random place, keep it with that place's chance, else try again
export function land(two: boolean, random = Math.random): number {
  for (;;) {
    const u = random() * 2 - 1;
    if (random() < chance(u, two)) return u;
  }
}

// The run printed on a certificate: n dots behind two slits, as [place, height], place from -1 to 1 and height from 0 to 1.
// Only the middle half of the screen, so the stripes are wide enough to see at that size.
// The seed (the certificate's id) decides every dot, so a certificate always shows the same ones.
export function seededRun(seed: string, n: number): [number, number][] {
  let h = 2166136261; // FNV-1a: text to a number
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const random = () => { // mulberry32: the next number from 0 to 1
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const middle = (): number => {
    const u = land(true, random) * 2;
    return Math.abs(u) <= 1 ? u : middle();
  };
  return Array.from({ length: n }, () => [middle(), random()]);
}
