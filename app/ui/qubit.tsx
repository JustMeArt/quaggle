"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { applyGate, H, X, Z } from "@/lib/sim";

// One qubit a|0⟩ + b|1⟩ with real amplitudes, drawn on the Bloch sphere seen from the front.
// Real amplitudes only reach this front circle; the depth direction is phase (complex numbers, a later course).
// Point at angle t from the top, clockwise: a = cos(t/2), b = sin(t/2).
const R = 90;
const C = 110; // centre of the drawing
const PAD = 24; // room for the |+⟩ and |−⟩ labels at the sides

const gates = { X, H, Z };

// always 3 decimals, so the text keeps its width while dragging (otherwise lines rewrap and the widget wobbles)
const num = (x: number) => (Math.abs(x) < 0.0005 ? 0 : x).toFixed(3).replace("-", "−");

export function Qubit({ a: a0 = 1, b: b0 = 0, showGates = false }: { a?: number; b?: number; showGates?: boolean }) {
  const [[a, b], setState] = useState<number[]>([a0, b0]);
  const [dragging, setDragging] = useState(false);

  const t = 2 * Math.atan2(b, a);
  const x = C + R * Math.sin(t);
  const y = C - R * Math.cos(t);

  // the drag gives an angle in (−180°, 180°], so a = cos(t/2) is never negative
  const setAngle = (angle: number) => setState([Math.cos(angle / 2), Math.sin(angle / 2)]);

  function drag(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * (2 * C + 2 * PAD) - PAD - C;
    const py = ((e.clientY - box.top) / box.height) * 2 * C - C;
    setAngle(Math.atan2(px, -py));
  }

  // arrow keys turn the point 15°, for keyboards and screen readers
  function key(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const deg = Math.round((t * 180) / Math.PI / 15) * 15 + step * 15;
    setAngle((((deg + 540) % 360) - 180) * (Math.PI / 180));
  }

  const ket = `${num(a)}|0⟩ ${b < -0.0005 ? "−" : "+"} ${num(Math.abs(b))}|1⟩`;
  const label = "font-mono text-sm fill-muted-foreground";

  return (
    <figure className="my-8 flex max-w-[65ch] flex-col gap-6 border-l-3 border-primary bg-card p-6 sm:flex-row sm:items-center">
      <svg
        viewBox={`${-PAD} 0 ${2 * C + 2 * PAD} ${2 * C}`}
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
        <text x={C} y={C - R - 6} textAnchor="middle" className={label}>|0⟩</text>
        <text x={C} y={C + R + 16} textAnchor="middle" className={label}>|1⟩</text>
        <text x={C + R + 4} y={C + 4} className={label}>|+⟩</text>
        <text x={C - R - 4} y={C + 4} textAnchor="end" className={label}>|−⟩</text>
        <line x1={C} y1={C} x2={x} y2={y} className="stroke-primary" strokeWidth={2} />
        <circle
          cx={x}
          cy={y}
          r={9}
          tabIndex={0}
          role="slider"
          aria-label="Qubit state"
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuenow={Math.round((t * 180) / Math.PI)}
          aria-valuetext={ket}
          onKeyDown={key}
          className="fill-primary outline-none focus-visible:stroke-ring focus-visible:stroke-[3]"
        />
      </svg>

      <figcaption className="flex-1 space-y-4">
        <p className="font-mono text-lg whitespace-pre">{ket}</p>
        {/* fixed columns, numbers right-aligned: nothing moves when the values change */}
        <div className="grid grid-cols-[auto_1fr_1fr] gap-x-4 gap-y-1 font-mono text-sm tabular-nums">
          <span />
          <span className="text-right text-muted-foreground">amplitude</span>
          <span className="text-right text-muted-foreground">probability</span>
          {[a, b].map((amp, result) => (
            <div key={result} className="col-span-3 grid grid-cols-subgrid">
              <span>read {result}</span>
              <span className="text-right">{num(amp)}</span>
              <span className="text-right">{num(amp * amp)}</span>
              <div className="col-span-3 mb-2 h-2 bg-muted">
                <div className="h-full bg-primary" style={{ width: `${amp * amp * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {showGates &&
            Object.entries(gates).map(([name, gate]) => (
              <Button key={name} variant="outline" onClick={() => setState(applyGate([a, b], 0, gate))}>
                {name}
              </Button>
            ))}
          <Button variant="ghost" onClick={() => setState([a0, b0])}>
            Reset
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">Drag the point{showGates && ", or press a gate"}.</p>
      </figcaption>
    </figure>
  );
}
