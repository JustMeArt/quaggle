"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fmt, type Gate, qiskit, run } from "@/lib/sim";

type Tool = Gate["name"];

// drawing sizes: one column per gate, one row per qubit, q0 on top like Qiskit's drawings
const COL = 44;
const ROW = 44;
const LEFT = 36; // room for the q0, q1 labels
const BOX = 30;
const EMPTY: Gate[] = []; // one shared default, so `circuit === start` works for "nothing placed yet"

// The circuit in the lessons (the playground has its own, <Workbench>): pick a gate, click a wire to add it, see every amplitude.
// `start`: gates already placed when the lesson loads (e.g. an oracle); Reset goes back to them.
export function Circuit({ qubits = 2, start = EMPTY }: { qubits?: number; start?: Gate[] }) {
  const [circuit, setCircuit] = useState<Gate[]>(start);
  const [tool, setTool] = useState<Tool>("H");
  const [control, setControl] = useState<number | null>(null); // CNOT: first click picked the control

  const state = run(circuit, qubits);

  function clickWire(q: number) {
    if (tool !== "CNOT") return setCircuit([...circuit, { name: tool, q }]);
    if (control === null) return setControl(q);
    if (control !== q) setCircuit([...circuit, { name: "CNOT", control, target: q }]);
    setControl(null); // clicking the control again cancels
  }

  const pick = (t: Tool) => {
    setTool(t);
    setControl(null);
  };

  const rows = Array.from({ length: qubits }, (_, q) => q);
  const y = (q: number) => ROW / 2 + q * ROW;
  const width = LEFT + Math.max(circuit.length + 1, 6) * COL; // wires at least 6 gates long, then grow
  const label = "font-mono text-sm";

  return (
    <figure className="my-8 space-y-5 border-l-3 border-primary bg-card p-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Gate to place">
        {(["H", "X", "Z", "CNOT"] as const).map((t) => (
          <Button key={t} variant={tool === t ? "default" : "outline"} aria-pressed={tool === t} onClick={() => pick(t)}>
            {t}
          </Button>
        ))}
        <Button variant="ghost" disabled={!circuit.length} onClick={() => setCircuit(circuit.slice(0, -1))}>
          Undo
        </Button>
        <Button variant="ghost" disabled={circuit === start} onClick={() => { setCircuit(start); setControl(null); }}>
          {start.length ? "Reset" : "Clear"}
        </Button>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {tool !== "CNOT"
          ? `Click a qubit's wire to add ${tool}.`
          : control === null
            ? "Click the control qubit's wire."
            : `Control is q${control}. Now click the target's wire.`}
      </p>

      <div className="overflow-x-auto">
        <svg width={width} height={qubits * ROW} className="select-none">
          {rows.map((q) => (
            // the whole row is the click target; Enter or Space for keyboards
            <g
              key={q}
              role="button"
              tabIndex={0}
              aria-label={`Add ${tool === "CNOT" ? (control === null ? "CNOT control" : "CNOT target") : tool} on qubit ${q}`}
              onClick={() => clickWire(q)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  clickWire(q);
                }
              }}
              className="group cursor-pointer outline-none"
            >
              <rect x={0} y={q * ROW} width={width} height={ROW} className="fill-transparent group-hover:fill-accent group-focus-visible:fill-accent" />
              <text x={4} y={y(q) + 5} className={`${label} fill-muted-foreground`}>q{q}</text>
              <line x1={LEFT - 4} y1={y(q)} x2={width} y2={y(q)} className={control === q ? "stroke-primary" : "stroke-foreground"} strokeWidth={control === q ? 3 : 1} />
            </g>
          ))}
          {circuit.map((g, i) => {
            const cx = LEFT + i * COL + COL / 2;
            if (g.name === "CNOT") {
              return (
                <g key={i} className="pointer-events-none">
                  <line x1={cx} y1={y(g.control)} x2={cx} y2={y(g.target)} className="stroke-foreground" strokeWidth={2} />
                  <circle cx={cx} cy={y(g.control)} r={5} className="fill-foreground" />
                  <circle cx={cx} cy={y(g.target)} r={11} className="fill-card stroke-foreground" strokeWidth={2} />
                  <path d={`M${cx - 11} ${y(g.target)}h22M${cx} ${y(g.target) - 11}v22`} className="stroke-foreground" strokeWidth={2} />
                </g>
              );
            }
            return (
              <g key={i} className="pointer-events-none">
                <rect x={cx - BOX / 2} y={y(g.q) - BOX / 2} width={BOX} height={BOX} className="fill-primary" />
                <text x={cx} y={y(g.q) + 5} textAnchor="middle" className={`${label} fill-primary-foreground font-semibold`}>{g.name}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption>
        <table className="w-full font-mono text-sm tabular-nums">
          <thead className="text-left text-xs text-muted-foreground">
            <tr>
              <th className="pb-1 font-normal">pattern</th>
              <th className="pb-1 font-normal">amplitude</th>
              <th className="w-1/2 pb-1 font-normal">probability</th>
            </tr>
          </thead>
          <tbody>
            {state.map((amp, i) => (
              <tr key={i} className={Math.abs(amp) < 0.0005 ? "text-muted-foreground" : ""}>
                {/* binary digits, qubit 0 on the right */}
                <td className="py-0.5">|{i.toString(2).padStart(qubits, "0")}⟩</td>
                <td className="whitespace-pre">{fmt(amp).padStart(6)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 bg-muted">
                      <div className="h-full bg-primary" style={{ width: `${amp * amp * 100}%` }} />
                    </div>
                    <span className="w-12 text-right">{fmt(amp * amp)}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </figcaption>

      {/* native <details>: closed by default, no state needed */}
      <details className="text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Show as Qiskit code</summary>
        <div className="mt-3 flex items-start gap-2">
          <pre className="flex-1 overflow-x-auto border-l-3 border-border bg-muted p-4 font-mono leading-relaxed">{qiskit(circuit, qubits)}</pre>
          <CopyCode text={qiskit(circuit, qubits)} />
        </div>
      </details>
    </figure>
  );
}

export function CopyCode({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      className={className}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? "Copied ✓" : "Copy"}
    </Button>
  );
}
