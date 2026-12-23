"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTurn } from "@/app/ui/use-turn";
import { fmt as num } from "@/lib/sim";
import { amplitudes, fromReal, type Vec } from "@/lib/bloch";

// One qubit in the lessons (math in lib/bloch.ts): the Bloch sphere seen straight from the front,
// so only the front circle of real amplitudes. The playground has the whole sphere: <BlochSphere>.
const R = 90;
const C = 110; // centre of the drawing
const PAD = 24; // room for the labels
const DEG = Math.PI / 180;

export function Qubit({ a: a0 = 1, b: b0 = 0, showGates = false }: { a?: number; b?: number; showGates?: boolean }) {
  const { point: v, end, put, press } = useTurn(fromReal(a0, b0));
  const [dragging, setDragging] = useState(false);

  // the numbers jump to the result at once; on the way the point leaves the front circle, where b isn't real
  const { a, b } = amplitudes(end);
  const at = ([x, , z]: Vec) => ({ x: C + R * x, y: C - R * z }); // point → drawing
  const p = at(v);
  const t = Math.atan2(end[0], end[2]); // angle from the top, clockwise

  function drag(e: React.PointerEvent<SVGSVGElement>) {
    const m = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    const u = (m.x - C) / R;
    const w = (C - m.y) / R;
    const len = Math.hypot(u, w) || 1;
    put([u / len, 0, w / len]); // front circle only
  }

  // arrow keys move the point 15°, for keyboards and screen readers.
  function key(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const t2 = (Math.round(t / DEG / 15) + step) * 15 * DEG;
    put([Math.sin(t2), 0, Math.cos(t2)]);
  }

  const ket = `${num(a)}|0⟩ ${b.re < -0.0005 ? "−" : "+"} ${num(Math.abs(b.re))}|1⟩`;
  const label = "font-mono text-sm fill-muted-foreground";

  const axes: [Vec, string][] = [
    [[0, 0, 1], "|0⟩"],
    [[0, 0, -1], "|1⟩"],
    [[1, 0, 0], "|+⟩"],
    [[-1, 0, 0], "|−⟩"],
  ];

  return (
    <figure className="my-8 flex flex-col gap-6 on-blueprint p-4 sm:flex-row sm:items-center sm:p-6 md:max-lg:flex-col md:max-lg:items-stretch">
      <svg
        viewBox={`${-PAD} ${-PAD / 2} ${2 * C + 2 * PAD} ${2 * C + PAD}`}
        className="w-60 shrink-0 cursor-grab touch-none select-none active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          drag(e);
        }}
        onPointerMove={(e) => dragging && drag(e)}
        onPointerUp={() => setDragging(false)}
      >
        <circle cx={C} cy={C} r={R} className="fill-none stroke-foreground" />
        {/* equator, flattened so the circle reads as a sphere */}
        <ellipse cx={C} cy={C} rx={R} ry={R / 4} className="fill-none stroke-border" strokeDasharray="4 4" />
        <line x1={C} y1={C - R} x2={C} y2={C + R} className="stroke-border" />
        {axes.map(([end, name]) => {
          const { x, y } = at(end.map((c) => c * 1.24) as Vec);
          return (
            <text key={name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className={label}>
              {name}
            </text>
          );
        })}
        <line x1={C} y1={C} x2={p.x} y2={p.y} className="stroke-primary" strokeWidth={2} />
        <circle
          cx={p.x}
          cy={p.y}
          r={10}
          tabIndex={0}
          role="slider"
          aria-label="Qubit state"
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuenow={Math.round(t / DEG)}
          aria-valuetext={ket}
          onKeyDown={key}
          className="fill-cta outline-none focus-visible:stroke-ring focus-visible:stroke-[3]"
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
            { text: num(b.re).padStart(6), prob: b.re ** 2 },
          ].map(({ text, prob }, result) => (
            <div key={result} className="col-span-3 grid grid-cols-subgrid">
              <span className="whitespace-nowrap">read {result}</span>
              <span className="text-right whitespace-pre">{text}</span>
              <span className="text-right">{num(prob)}</span>
              <div className="col-span-3 mb-2 h-3 bg-muted">
                <div className="h-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${prob * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {showGates &&
            (["X", "H", "Z"] as const).map((name) => (
              <Button key={name} variant="outline" className="size-11 border-input font-mono text-base font-semibold dark:bg-transparent" onClick={() => press(name)}>
                {name}
              </Button>
            ))}
          <Button variant="ghost" className="h-11" onClick={() => put(fromReal(a0, b0))}>
            Reset
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Drag the point{showGates && ", or press a gate"}.
        </p>
      </figcaption>
    </figure>
  );
}
