// The double-slit experiment behind the home page dots.
// u: place on the screen, -1 (left edge) to 1 (right edge). Result: how likely a dot lands there, 0 to 1.
// One slit gives a single wide hump, sinc². Two slits interfere: the same hump cut into stripes by cos².
export function chance(u: number, two: boolean) {
  const x = u * 4.4;
  const hump = x ? Math.sin(x) / x : 1;
  return hump * hump * (two ? Math.cos(u * 22) ** 2 : 1);
}

// where one dot lands: pick a random place, keep it with that place's chance, else try again
export function land(two: boolean): number {
  for (;;) {
    const u = Math.random() * 2 - 1;
    if (Math.random() < chance(u, two)) return u;
  }
}
