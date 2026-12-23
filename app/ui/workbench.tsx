"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyCode } from "@/app/ui/circuit";
import { fmt, type Gate, measure, qiskit, run } from "@/lib/sim";
import { cn } from "@/lib/utils";

type Tool = Gate["name"];
const MAX = 4; // qubits; 16 columns is what still fits
const SHOTS = 200;

const starts: Record<string, { qubits: number; gates: Gate[] }> = {
  "Coin flip": { qubits: 1, gates: [{ name: "H", q: 0 }] },
  "Bell pair": { qubits: 2, gates: [{ name: "H", q: 0 }, { name: "CNOT", control: 0, target: 1 }] },
  "Three in step": { qubits: 3, gates: [{ name: "H", q: 0 }, { name: "CNOT", control: 0, target: 1 }, { name: "CNOT", control: 1, target: 2 }] },
  "Cancel out": { qubits: 1, gates: [{ name: "H", q: 0 }, { name: "H", q: 0 }] },
  "Hidden minus": { qubits: 2, gates: [{ name: "H", q: 0 }, { name: "H", q: 1 }, { name: "Z", q: 0 }] },
};

// drawing sizes: one column per gate, one row per qubit, q0 on top like Qiskit's drawings
const COL = 64;
const ROW = 76;
const LEFT = 78; // room for the q0, q1 labels
const x = (i: number) => LEFT + i * COL + COL / 2;
const y = (q: number) => 8 + ROW / 2 + q * ROW;
const text = "fill-current stroke-none font-mono text-lg";
const touches = (g: Gate, q: number) => (g.name === "CNOT" ? g.control === q || g.target === q : g.q === q);

const onKey = (e: React.KeyboardEvent, act: () => void) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  act();
};

// The playground's circuit, big, on deep green (design/mockup/playground.html). Lessons use the smaller <Circuit>.
export function Workbench() {
  const [{ qubits, gates }, setCircuit] = useState(starts["Bell pair"]);
  const [tool, setTool] = useState<Tool>("H");
  const [control, setControl] = useState<number | null>(null); // CNOT: first click picked the control
  const [shots, setShots] = useState<{ results: number[]; shown: number } | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const wires = useRef<HTMLDivElement>(null);
  useEffect(() => () => clearInterval(timer.current), []);

  const state = run(gates, qubits);
  const measuring = shots !== null && shots.shown < SHOTS;

  // every change of the circuit goes through here: old measurements no longer fit it
  function change(next: { qubits: number; gates: Gate[] }) {
    clearInterval(timer.current);
    setShots(null);
    setControl(null);
    if (next.qubits === 1 && tool === "CNOT") setTool("H");
    setCircuit(next);
  }

  function clickWire(q: number) {
    if (tool === "CNOT" && control === null) return setControl(q);
    if (control === q) return setControl(null); // the control again: cancel
    change({ qubits, gates: [...gates, tool === "CNOT" ? { name: tool, control: control!, target: q } : { name: tool, q }] });
    // a long circuit scrolls: keep its end in view
    requestAnimationFrame(() => wires.current?.scrollTo({ left: wires.current.scrollWidth }));
  }

  // all 200 results are drawn at once; the timer only reveals them, slowly at first
  function shoot() {
    clearInterval(timer.current);
    const results = Array.from({ length: SHOTS }, () => measure(state, Math.random()));
    let shown = matchMedia("(prefers-reduced-motion: reduce)").matches ? SHOTS : 0;
    setShots({ results, shown });
    if (shown) return;
    timer.current = setInterval(() => {
      shown = Math.min(SHOTS, shown + (shown < 12 ? 1 : 3));
      setShots({ results, shown });
      if (shown === SHOTS) clearInterval(timer.current);
    }, 35);
  }

  const seen = shots?.results.slice(0, shots.shown);
  const pattern = (i: number) => i.toString(2).padStart(qubits, "0"); // qubit 0 on the right
  const perRow = [20, 14, 10, 7][qubits - 1]; // squares side by side, so that they come out roughly square
  const code = qiskit(gates, qubits);
  const next = x(gates.length);
  const small = "h-11 px-3.5 text-base font-normal";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Gate to place">
          {(["H", "X", "Z", "CNOT"] as const).map((t) => (
            <Button
              key={t}
              variant={tool === t ? "default" : "outline"}
              aria-pressed={tool === t}
              disabled={t === "CNOT" && qubits === 1}
              onClick={() => { setTool(t); setControl(null); }}
              className={cn("h-13 min-w-13 px-3.5 font-mono text-lg font-semibold", tool !== t && "border-input dark:bg-transparent")}
            >
              {t}
            </Button>
          ))}
        </div>
        <div className="-mx-3.5 flex flex-wrap">
          <Button variant="ghost" className={small} disabled={qubits === 1} onClick={() => change({ qubits: qubits - 1, gates: gates.filter((g) => !touches(g, qubits - 1)) })}>− qubit</Button>
          <Button variant="ghost" className={small} disabled={qubits === MAX} onClick={() => change({ qubits: qubits + 1, gates })}>+ qubit</Button>
          <Button variant="ghost" className={small} disabled={!gates.length} onClick={() => change({ qubits, gates: gates.slice(0, -1) })}>Undo</Button>
          <Button variant="ghost" className={small} disabled={!gates.length} onClick={() => change({ qubits, gates: [] })}>Clear</Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 text-[15px]">
        <span className="text-muted-foreground">Or start from:</span>
        {Object.entries(starts).map(([name, start]) => {
          const on = start.qubits === qubits && JSON.stringify(start.gates) === JSON.stringify(gates);
          return (
            <button key={name} type="button" aria-pressed={on} onClick={() => change(start)} className={cn("my-1 border-b border-input py-1.5 hover:border-cta", on && "border-cta font-semibold")}>
              {name}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
        <div className="min-w-0">
          <div ref={wires} className="blueprint-grid overflow-x-auto border">
            <svg width="100%" height={qubits * ROW + 16} style={{ minWidth: x(gates.length + 1) + 40 }} className="block fill-none stroke-current stroke-2 select-none">
              {Array.from({ length: qubits }, (_, q) => (
                // the whole row is the click target
                <g
                  key={q}
                  role="button"
                  tabIndex={0}
                  aria-label={`Add ${tool === "CNOT" ? (control === null ? "CNOT control" : "CNOT target") : tool} on qubit ${q}`}
                  onClick={() => clickWire(q)}
                  onKeyDown={(e) => onKey(e, () => clickWire(q))}
                  className="group cursor-pointer outline-none"
                >
                  <rect y={8 + q * ROW} width="100%" height={ROW} className="fill-transparent stroke-none group-hover:fill-accent group-focus-visible:fill-accent" />
                  <text x={28} y={y(q) + 6} textAnchor="middle" className={text}>q{q}</text>
                  <line x1={LEFT - 28} y1={y(q)} x2="100%" y2={y(q)} />
                  {measuring && <line x1={LEFT - 28} y1={y(q)} x2="100%" y2={y(q)} className="signal stroke-cta stroke-4" />}
                  {/* what a click would add */}
                  <g strokeDasharray="4 4" className="opacity-0 group-hover:opacity-80 group-focus-visible:opacity-80">
                    {tool !== "CNOT" ? (
                      <>
                        <rect x={next - 22} y={y(q) - 22} width={44} height={44} className="fill-blueprint" />
                        <text x={next} y={y(q) + 6} textAnchor="middle" className={text}>{tool}</text>
                      </>
                    ) : control === null ? (
                      <circle cx={next} cy={y(q)} r={8} className="fill-blueprint" />
                    ) : (
                      control !== q && <path d={`M${next} ${y(control)}V${y(q)}m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`} />
                    )}
                  </g>
                </g>
              ))}
              {control !== null && <circle cx={next} cy={y(control)} r={8} className="pointer-events-none fill-cta stroke-cta" />}
              {gates.map((g, i) => {
                const remove = () => change({ qubits, gates: gates.filter((_, j) => j !== i) });
                return (
                  <g key={i} role="button" tabIndex={0} aria-label={`Remove ${g.name}, gate ${i + 1}`} onClick={remove} onKeyDown={(e) => onKey(e, remove)} className="group cursor-pointer outline-none">
                    {g.name === "CNOT" ? (
                      <g className="group-hover:stroke-cta group-focus-visible:stroke-cta">
                        <line x1={x(i)} y1={y(g.control)} x2={x(i)} y2={y(g.target)} />
                        <circle cx={x(i)} cy={y(g.control)} r={7} className="fill-current" />
                        <circle cx={x(i)} cy={y(g.target)} r={17} className="fill-blueprint" />
                        <path d={`M${x(i) - 17} ${y(g.target)}h34m-17 -17v34`} />
                      </g>
                    ) : (
                      <>
                        <rect x={x(i) - 22} y={y(g.q) - 22} width={44} height={44} className="fill-mint stroke-none group-hover:fill-cta group-focus-visible:fill-cta" />
                        <text x={x(i)} y={y(g.q) + 6} textAnchor="middle" className={cn(text, "fill-cta-foreground font-semibold")}>{g.name}</text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-3 text-[15px] text-muted-foreground" aria-live="polite">
            {tool !== "CNOT"
              ? `Click a wire to add ${tool}. Click a gate to remove it.`
              : control === null
                ? "Click the wire of the qubit that decides (the control)."
                : `q${control} decides. Now click the wire it should flip.`}
          </p>
        </div>

        {/* narrow screens: results first, code last. Fixed height on wide ones, so the results stay put while the code grows */}
        <div className="order-last min-w-0 text-sm lg:order-none">
          <div className="mb-1.5 flex min-h-11 items-center justify-between">
            <span>The same in Qiskit</span>
            <CopyCode text={code} className="dark:bg-transparent" />
          </div>
          <pre className="overflow-auto border-l-3 py-1 pl-4 font-mono text-[13px] leading-relaxed lg:h-60">{code}</pre>
        </div>

        <section className="min-w-0 border-t pt-7 lg:col-span-2" aria-labelledby="results">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <div>
              <h2 id="results" className="text-[clamp(1.6rem,3vw,2.25rem)] leading-tight font-light tracking-tight">What you&apos;d read at the end</h2>
              <p className="mt-2 flex gap-5 text-sm text-muted-foreground">
                <span><i className="mr-2 inline-block size-3 bg-mint" />amplitude above 0</span>
                <span><i className="mr-2 inline-block size-3 bg-coral" />below 0</span>
              </p>
            </div>
            <Button variant="cta" className="h-13 gap-6 px-5 text-base" onClick={shoot}>
              Measure {SHOTS} times <span aria-hidden>→</span>
            </Button>
          </div>
          <ol className="mt-7 grid gap-[clamp(6px,1.2vw,20px)] overflow-x-auto pb-1.5" style={{ gridTemplateColumns: `repeat(${state.length}, minmax(${qubits === MAX ? 54 : 64}px, 1fr))` }}>
            {state.map((amp, i) => {
              const p = amp * amp;
              const never = p < 1e-6;
              const color = amp < 0 ? "border-coral bg-coral" : "border-mint bg-mint";
              const count = seen?.filter((r) => r === i).length;
              return (
                <li key={i} className={cn("font-mono text-sm whitespace-nowrap", qubits === MAX && "text-xs", never && "text-muted-foreground")}>
                  <div className="relative h-48 border-b-2 border-foreground bg-foreground/5 sm:h-60">
                    {/* while measuring, the prediction stays as a dashed outline */}
                    <div className={cn("absolute inset-x-0 bottom-0 transition-[height] duration-450 motion-reduce:transition-none", !never && "border-2", color, seen && "border-dashed bg-transparent")} style={{ height: `${p * 100}%` }} />
                    {Array.from({ length: count ?? 0 }, (_, k) => (
                      <i
                        key={k}
                        className={cn("absolute duration-300 motion-safe:animate-in motion-safe:zoom-in-150 motion-safe:slide-in-from-top-6", color)}
                        style={{
                          left: `${((k % perRow) / perRow) * 100}%`,
                          bottom: `${((Math.floor(k / perRow) * perRow) / SHOTS) * 100}%`,
                          width: `calc(${100 / perRow}% - 1.5px)`,
                          height: `calc(${(perRow / SHOTS) * 100}% - 1.5px)`,
                        }}
                      />
                    ))}
                  </div>
                  <b className={cn("mt-2.5 block text-base", qubits === MAX && "text-[13px]", never && "font-normal")}>|{pattern(i)}⟩</b>
                  <span className="block">{fmt(amp)}</span>
                  <span className="block text-muted-foreground">{count === undefined ? `${Math.round(p * 1000) / 10}%` : `${count} ×`}</span>
                </li>
              );
            })}
          </ol>
          <p className="sr-only" aria-live="polite">{shots?.shown === SHOTS && `Measured ${SHOTS} times.`}</p>
        </section>
      </div>
    </div>
  );
}
