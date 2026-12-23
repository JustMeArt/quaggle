"use client";

import { useEffect, useRef, useState } from "react";
import { type GateName, turn, type Vec } from "@/lib/bloch";

// where the point started, the gate turning it, and how far that turn is (0 to 1)
type Move = { from: Vec; gate?: GateName; u: number };
const at = ({ from, gate, u }: Move): Vec => (gate ? turn(from, gate, u) : from);

// A point on the Bloch sphere that travels when a gate is pressed (both spheres use it).
// point: where it is now; end: where it will be; trail: the way it came
export function useTurn(start: Vec) {
  const [move, setMove] = useState<Move>({ from: start, u: 0 });
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function put(from: Vec) {
    cancelAnimationFrame(frame.current);
    setMove({ from, u: 0 });
  }

  function press(gate: GateName) {
    cancelAnimationFrame(frame.current);
    const from = at({ ...move, u: 1 }); // pressed in the middle of a turn: finish that one first
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setMove({ from, gate, u: 1 });
    setMove({ from, gate, u: 0 });
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / 750);
      setMove({ from, gate, u: 1 - (1 - t) ** 3 });
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  const trail = move.gate ? Array.from({ length: 33 }, (_, i) => at({ ...move, u: (move.u * i) / 32 })) : [];
  return { point: at(move), end: at({ ...move, u: 1 }), trail, put, press };
}
