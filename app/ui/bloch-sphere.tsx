"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/sim";
import { amplitudes, type GateName, gates, turn, type Vec } from "@/lib/bloch";

// The playground's sphere: the whole Bloch sphere, seen from a little above and to the side.
// Gates turn the point there and leave a trail. Lessons use the flat <Qubit>. Math in lib/bloch.ts.
const DEG = Math.PI / 180;
const A = -25 * DEG; // turned around the vertical axis
const E = 20 * DEG; // tilted towards you
const R = 112;

// 3D point → drawing. `front` is false on the far side of the sphere. Rounded, so server and browser agree.
function project([x, y, z]: Vec) {
  const x1 = x * Math.cos(A) - y * Math.sin(A);
  const y1 = x * Math.sin(A) + y * Math.cos(A); // into the screen
  const round = (n: number) => Math.round(n * 10) / 10;
  return {
    sx: round(R * x1),
    sy: round(-R * (z * Math.cos(E) + y1 * Math.sin(E))),
    front: z * Math.sin(E) - y1 * Math.cos(E) >= -0.01,
  };
}

// drawing → 3D point on the front half of the sphere (the same steps as project, backwards)
function unproject(u: number, w: number): Vec {
  const len = Math.hypot(u, w);
  if (len > 1) [u, w] = [u / len, w / len]; // outside the circle: the rim
  const toYou = Math.sqrt(Math.max(0, 1 - u * u - w * w));
  const z = w * Math.cos(E) + toYou * Math.sin(E);
  const y1 = w * Math.sin(E) - toYou * Math.cos(E);
  return [u * Math.cos(A) + y1 * Math.sin(A), -u * Math.sin(A) + y1 * Math.cos(A), z];
}

const line = (points: Vec[]) => points.map(project).map(({ sx, sy }, i) => `${i ? "L" : "M"}${sx} ${sy}`).join("");

// a circle on the sphere: the near half solid, the far half dashed
function ring(at: (s: number) => Vec, opacity = 1) {
  const points = Array.from({ length: 97 }, (_, i) => at((i / 96) * 2 * Math.PI));
  const half = (front: boolean) => points.slice(1).map((p, i) => (project(p).front === front ? line([points[i], p]) : "")).join("");
  return { near: half(true), far: half(false), opacity };
}
const upright = (deg: number, opacity?: number) => ring((s) => [Math.sin(s) * Math.cos(deg * DEG), Math.sin(s) * Math.sin(deg * DEG), Math.cos(s)], opacity);
const level = (deg: number, opacity?: number) => ring((s) => [Math.cos(deg * DEG) * Math.cos(s), Math.cos(deg * DEG) * Math.sin(s), Math.sin(deg * DEG)], opacity);
const rings = [level(0), upright(0), upright(60, 0.45), upright(120, 0.45), level(45, 0.45), level(-45, 0.45)];

const names = ([[[0, 0, 1], "|0⟩"], [[0, 0, -1], "|1⟩"], [[1, 0, 0], "|+⟩"], [[-1, 0, 0], "|−⟩"], [[0, 1, 0], "|+i⟩"], [[0, -1, 0], "|−i⟩"]] as [Vec, string][]).map(([end, name]) => {
  const { sx, sy } = project(end);
  const len = Math.hypot(sx, sy);
  // the ends at the rim get their label outside the sphere, |±i⟩ inside
  const far = len > 90 ? (R + (end[2] ? 16 : 26)) / len : 1.3;
  return { name, x: Math.round(sx * far), y: Math.round(sy * far) };
});

// where the point started, the gate turning it, and how far that turn is (0 to 1)
type Move = { from: Vec; gate?: GateName; u: number };
const at = ({ from, gate, u }: Move): Vec => (gate ? turn(from, gate, u) : from);

export function BlochSphere() {
  const [move, setMove] = useState<Move>({ from: [0, 0, 1], u: 0 });
  const [dragging, setDragging] = useState(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const v = at(move);
  const { a, b, theta, phi } = amplitudes(v);
  const p = project(v);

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

  function drag(e: React.PointerEvent<SVGSVGElement>) {
    const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    put(unproject(at.x / R, -at.y / R));
  }

  // arrow keys, 15° a step: up/down towards |0⟩/|1⟩, left/right around the vertical axis
  function key(e: React.KeyboardEvent) {
    const [down, side] = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key] ?? [0, 0];
    if (!down && !side) return;
    e.preventDefault();
    const snap = (rad: number, by: number) => (by ? (Math.round(rad / DEG / 15) + by) * 15 * DEG : rad);
    const th = Math.min(Math.PI, Math.max(0, snap(theta, down)));
    const ph = snap(phi, side);
    put([Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]);
  }

  const re = fmt(b.re);
  // a minus sign makes a number one character wider: keep a slot for it so nothing shifts when the sign flips
  const ket = `${fmt(a)}|0⟩ + (${re} ${b.im < -0.0005 ? "−" : "+"} ${fmt(Math.abs(b.im))}i)|1⟩${re[0] === "−" ? "" : " "}`;
  const trail = move.gate ? Array.from({ length: 33 }, (_, i) => at({ ...move, u: (move.u * i) / 32 })) : [];

  return (
    <div className="grid items-center gap-x-16 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
      {/* phones: narrower than the screen, so there is room beside it to scroll the page */}
      <svg
        viewBox="-150 -142 300 284"
        className="mx-auto w-full max-w-72 cursor-grab touch-none fill-none stroke-current stroke-[1.2] select-none active:cursor-grabbing sm:max-w-md lg:max-w-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          drag(e);
        }}
        onPointerMove={(e) => dragging && drag(e)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <circle r={R} className="fill-white/30 stroke-2" />
        {rings.map(({ near, far, opacity }, i) => (
          <g key={i} opacity={opacity}>
            <path d={far} strokeDasharray="3 4" opacity={0.35} />
            <path d={near} />
          </g>
        ))}
        {names.map(({ name, x, y }) => (
          <text key={name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-current stroke-none font-mono text-[15px]">{name}</text>
        ))}
        <path d={line(trail)} className="stroke-3" opacity={0.45} />
        <line x2={p.sx} y2={p.sy} className="stroke-4" />
        <circle
          cx={p.sx}
          cy={p.sy}
          r={12}
          tabIndex={0}
          role="slider"
          aria-label="Qubit state: up and down tilt, left and right turn the phase"
          aria-valuemin={0}
          aria-valuemax={180}
          aria-valuenow={Math.round(theta / DEG)}
          aria-valuetext={ket}
          onKeyDown={key}
          fillOpacity={p.front ? 1 : 0.45}
          className="fill-cta stroke-[2.5] outline-none focus-visible:stroke-[5]"
        />
      </svg>

      <div>
        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.12] font-light tracking-tight text-balance">One qubit, all the way round.</h2>
        <p className="mt-3.5 max-w-[42ch]">Drag the point, or press a gate and watch it turn. Up is 0, down is 1, and going around changes the phase.</p>
        <p className="mt-7 mb-4 font-mono text-[15px] whitespace-pre sm:text-xl">{ket}</p>
        {/* fixed columns, numbers right-aligned: nothing moves when the values change */}
        <div className="grid grid-cols-[auto_1fr_4rem] items-center gap-x-3.5 gap-y-2.5 font-mono text-[15px] tabular-nums">
          {[a * a, b.re ** 2 + b.im ** 2].map((prob, result) => (
            <div key={result} className="col-span-3 grid grid-cols-subgrid items-center">
              <span>read {result}</span>
              <span className="h-5 border-[1.5px] border-current"><i className="block h-full bg-current" style={{ width: `${prob * 100}%` }} /></span>
              <span className="text-right">{(prob * 100).toFixed(1)}%</span>
            </div>
          ))}
          <span>phase</span>
          <span className="col-span-2 text-right">{`${Math.round(phi / DEG)}°`.replace("-", "−")}</span>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {(Object.keys(gates) as GateName[]).map((name) => (
            <Button key={name} variant="ghost" onClick={() => press(name)} className="size-12 border-current sm:size-13 font-mono text-lg font-semibold hover:bg-foreground hover:text-mint dark:hover:bg-foreground">
              {name}
            </Button>
          ))}
          <Button variant="ghost" onClick={() => put([0, 0, 1])} className="h-12 px-3 text-base font-normal hover:bg-transparent hover:underline dark:hover:bg-transparent">Reset</Button>
        </div>
      </div>
    </div>
  );
}
