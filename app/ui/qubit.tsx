"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fmt as num } from "@/lib/sim";
import { amplitudes, fromReal, gates, type Complex, type Vec } from "@/lib/bloch";

// One qubit on the Bloch sphere (math in lib/bloch.ts).
// Default: seen straight from the front, so only the front circle of real amplitudes (the intro lessons).
// With `phase`: seen from a little above and to the side, the point moves over the whole sphere,
// b becomes complex, and S/T turn the point around the vertical axis.
const R = 90;
const C = 110; // centre of the drawing
const PAD = 24; // room for the side labels
const DEG = Math.PI / 180;

const cnum = ({ re, im }: Complex) => `${num(re)} ${im < -0.0005 ? "−" : "+"} ${num(Math.abs(im))}i`;

// 3D point → drawing. First turn the sphere by A around the vertical axis, then tilt it by E towards you.
// `front` is false when the point is on the far side of the sphere.
function project([x, y, z]: Vec, A: number, E: number) {
  const x1 = x * Math.cos(A) - y * Math.sin(A);
  const y1 = x * Math.sin(A) + y * Math.cos(A); // into the screen
  const up = z * Math.cos(E) + y1 * Math.sin(E);
  const toYou = z * Math.sin(E) - y1 * Math.cos(E);
  return { sx: C + R * x1, sy: C - R * up, front: toYou >= -0.01 };
}

// drawing → 3D point on the front half of the sphere (the same steps as project, backwards)
function unproject(u: number, w: number, A: number, E: number): Vec {
  const len = Math.hypot(u, w);
  if (len > 1) [u, w] = [u / len, w / len]; // outside the circle: the rim
  const toYou = Math.sqrt(Math.max(0, 1 - u * u - w * w));
  const z = w * Math.cos(E) + toYou * Math.sin(E);
  const y1 = w * Math.sin(E) - toYou * Math.cos(E);
  return [u * Math.cos(A) + y1 * Math.sin(A), -u * Math.sin(A) + y1 * Math.cos(A), z];
}

// a circle on the sphere, drawn as an SVG path
const ring = (at: (s: number) => Vec, A: number, E: number) =>
  Array.from({ length: 65 }, (_, i) => {
    const { sx, sy } = project(at((i / 64) * 2 * Math.PI), A, E);
    return `${i ? "L" : "M"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
  }).join("");

// `big`: a larger sphere, for the playground
export function Qubit({ a: a0 = 1, b: b0 = 0, showGates = false, phase = false, big = false }: { a?: number; b?: number; showGates?: boolean; phase?: boolean; big?: boolean }) {
  const [v, setV] = useState<Vec>(fromReal(a0, b0));
  const [dragging, setDragging] = useState(false);
  const A = phase ? -25 * DEG : 0;
  const E = phase ? 20 * DEG : 0;

  const { a, b, theta, phi } = amplitudes(v);
  const p = project(v, A, E);
  const t = Math.atan2(v[0], v[2]); // front view: angle from the top, clockwise

  function drag(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const u = (((e.clientX - box.left) / box.width) * (2 * C + 2 * PAD) - PAD - C) / R;
    const w = (C - ((e.clientY - box.top) / box.height) * 2 * C) / R;
    if (phase) return setV(unproject(u, w, A, E));
    const len = Math.hypot(u, w) || 1;
    setV([u / len, 0, w / len]); // front circle only
  }

  // arrow keys move the point 15°, for keyboards and screen readers.
  // Front view: around the circle. With phase: up/down towards |0⟩/|1⟩, left/right around the vertical axis.
  function key(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const snap = (rad: number, by: number) => (Math.round(rad / DEG / 15) * 15 + by * 15) * DEG;
    if (!phase) {
      const t2 = snap(t, step);
      return setV([Math.sin(t2), 0, Math.cos(t2)]);
    }
    const vertical = e.key === "ArrowUp" || e.key === "ArrowDown";
    const th = vertical ? Math.min(Math.PI, Math.max(0, snap(theta, -step))) : theta;
    const ph = vertical ? phi : snap(phi, step);
    setV([Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]);
  }

  const bText = phase ? `(${cnum(b)})` : num(Math.abs(b.re));
  // a minus sign makes a number one character wider: keep a slot for it so nothing shifts when the sign flips
  const slot = phase && num(b.re)[0] !== "−" ? " " : "";
  const ket = `${num(a)}|0⟩ ${!phase && b.re < -0.0005 ? "−" : "+"} ${bText}|1⟩${slot}`;
  const label = "font-mono text-sm fill-muted-foreground";

  // axis ends with their labels: |0⟩ |1⟩ always, |±⟩ at the sides, |±i⟩ only when the depth axis is visible
  const axes: [Vec, string][] = [
    [[0, 0, 1], "|0⟩"],
    [[0, 0, -1], "|1⟩"],
    [[1, 0, 0], "|+⟩"],
    [[-1, 0, 0], "|−⟩"],
    ...(phase ? ([[[0, 1, 0], "|+i⟩"], [[0, -1, 0], "|−i⟩"]] as [Vec, string][]) : []),
  ];
  const shownGates = phase ? gates : { X: gates.X, H: gates.H, Z: gates.Z };

  return (
    <figure className="my-8 flex flex-col gap-6 border-l-3 border-primary bg-card p-4 sm:flex-row sm:items-center sm:p-6">
      <svg
        viewBox={`${-PAD} 0 ${2 * C + 2 * PAD} ${2 * C}`}
        className={`${big ? "w-60 sm:w-96" : "w-60"} shrink-0 cursor-grab touch-none select-none active:cursor-grabbing`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          drag(e);
        }}
        onPointerMove={(e) => dragging && drag(e)}
        onPointerUp={() => setDragging(false)}
      >
        <circle cx={C} cy={C} r={R} className="fill-none stroke-foreground" />
        {phase ? (
          <>
            {/* equator and the circle through |0⟩ and |+⟩ */}
            <path d={ring((s) => [Math.cos(s), Math.sin(s), 0], A, E)} className="fill-none stroke-border" strokeDasharray="4 4" />
            <path d={ring((s) => [Math.cos(s), 0, Math.sin(s)], A, E)} className="fill-none stroke-border" strokeDasharray="4 4" />
            {axes.map(([end], i) =>
              i % 2 ? null : (
                <line
                  key={i}
                  x1={project(end.map((c) => -c) as Vec, A, E).sx}
                  y1={project(end.map((c) => -c) as Vec, A, E).sy}
                  x2={project(end, A, E).sx}
                  y2={project(end, A, E).sy}
                  className="stroke-border"
                />
              ),
            )}
          </>
        ) : (
          <>
            {/* equator, flattened so the circle reads as a sphere */}
            <ellipse cx={C} cy={C} rx={R} ry={R / 4} className="fill-none stroke-border" strokeDasharray="4 4" />
            <line x1={C} y1={C - R} x2={C} y2={C + R} className="stroke-border" />
          </>
        )}
        {axes.map(([end, name]) => {
          const at = project(end.map((c) => c * 1.1) as Vec, A, E);
          return (
            <text key={name} x={at.sx} y={at.sy} textAnchor="middle" dominantBaseline="middle" className={label}>
              {name}
            </text>
          );
        })}
        <line x1={C} y1={C} x2={p.sx} y2={p.sy} className="stroke-primary" strokeWidth={2} opacity={p.front ? 1 : 0.4} />
        <circle
          cx={p.sx}
          cy={p.sy}
          r={9}
          tabIndex={0}
          role="slider"
          aria-label={phase ? "Qubit state: up and down tilt, left and right turn the phase" : "Qubit state"}
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuenow={Math.round((phase ? theta : t) / DEG)}
          aria-valuetext={ket}
          onKeyDown={key}
          opacity={p.front ? 1 : 0.4}
          className="fill-primary outline-none focus-visible:stroke-ring focus-visible:stroke-[3]"
        />
      </svg>

      <figcaption className="flex-1 space-y-4">
        <p className="font-mono text-base whitespace-pre sm:text-lg">{ket}</p>
        {/* fixed columns, numbers right-aligned: nothing moves when the values change */}
        <div className="grid grid-cols-[auto_1fr_1fr] gap-x-4 gap-y-1 font-mono text-sm tabular-nums">
          <span />
          <span className="text-right text-muted-foreground">amplitude</span>
          <span className="text-right text-muted-foreground">probability</span>
          {[
            { text: num(a), prob: a * a },
            { text: phase ? cnum(b).padStart(15) : num(b.re).padStart(6), prob: b.re ** 2 + b.im ** 2 },
          ].map(({ text, prob }, result) => (
            <div key={result} className="col-span-3 grid grid-cols-subgrid">
              <span className="whitespace-nowrap">read {result}</span>
              <span className="text-right whitespace-pre">{text}</span>
              <span className="text-right">{num(prob)}</span>
              <div className="col-span-3 mb-2 h-2 bg-muted">
                <div className="h-full bg-primary" style={{ width: `${prob * 100}%` }} />
              </div>
            </div>
          ))}
          {phase && (
            <>
              <span>phase</span>
              <span className="col-span-2 text-right">{`${Math.round(phi / DEG)}°`.replace("-", "−")}</span>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {showGates &&
            Object.entries(shownGates).map(([name, gate]) => (
              <Button key={name} variant="outline" onClick={() => setV(gate(v))}>
                {name}
              </Button>
            ))}
          <Button variant="ghost" onClick={() => setV(fromReal(a0, b0))}>
            Reset
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          {phase ? "Drag the point over the front of the sphere" : "Drag the point"}
          {showGates && (phase ? "; gates reach the back too" : ", or press a gate")}.
        </p>
      </figcaption>
    </figure>
  );
}
