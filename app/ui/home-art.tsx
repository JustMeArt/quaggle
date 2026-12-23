import type { CSSProperties } from "react";

// The drawings on the home and courses pages: dark lines on a flat colour, all in currentColor. Decoration, so hidden from screen readers.

// the part's place in line when a drawing builds itself up (<BuildUp>)
const nth = (i: number) => ({ "--i": i }) as CSSProperties;

// what the two-slit dots add up to: the chance of each place, as bars
export function Bars() {
  return (
    <div className="flex h-38 items-end gap-1 sm:gap-1.5" aria-hidden>
      {Array.from({ length: 32 }, (_, i) => {
        const x = (i - 15.5) / 4.2;
        return <i key={i} className="flex-1 bg-current" style={{ ...nth(i), height: `${(4 + 96 * ((Math.sin(x) / x) * Math.cos(x * 1.6)) ** 2).toFixed(1)}%` }} />;
      })}
    </div>
  );
}

export function Code() {
  return <pre className="font-mono text-sm leading-relaxed" aria-hidden>{["qc = QuantumCircuit(2)", "qc.h(0)", "qc.cx(0, 1)", "qc.measure_all()"].map((line, i) => <span key={line} className="block" style={nth(i)}>{line}</span>)}</pre>;
}

// a gate: [x, wire, name], or a CNOT: [x, control wire, target wire]
type Gate = [number, number, string | number];
export const kickback: Gate[] = [[80, 0, "H"], [80, 1, "H"], [270, 0, 1], [400, 0, "H"], [490, 0, "M"]];
export const bigCircuit: Gate[] = [[70, 0, "H"], [160, 0, 1], [250, 1, 2], [340, 0, "Z"], [340, 2, "X"], [430, 1, "H"], [505, 0, "M"], [505, 1, "M"], [505, 2, "M"]];

export function CircuitArt({ wires, gates, fill }: { wires: number; gates: Gate[]; fill: string }) {
  const y = (wire: number) => 40 + wire * 80;
  return (
    <svg viewBox={`0 0 560 ${wires * 80}`} className="w-full fill-none stroke-current" strokeWidth={2} aria-hidden>
      {Array.from({ length: wires }, (_, w) => <path key={w} d={`M10 ${y(w)}H550`} />)}
      {gates.map(([x, w, g], i) =>
        typeof g === "number" ? (
          <g key={`${x} ${w}`} style={nth(i)}>
            <path d={`M${x} ${y(w)}V${y(g) + 17}M${x - 17} ${y(g)}h34`} />
            <circle cx={x} cy={y(w)} r={7} className="fill-current" />
            <circle cx={x} cy={y(g)} r={17} />
          </g>
        ) : (
          <g key={`${x} ${w}`} style={nth(i)}>
            <rect x={x - 21} y={y(w) - 21} width={42} height={42} className={fill} />
            <text x={x} y={y(w) + 7} textAnchor="middle" className="fill-current stroke-none font-mono text-xl">{g}</text>
          </g>
        ),
      )}
    </svg>
  );
}

// article pictures
export function Waves() {
  return (
    <svg viewBox="0 0 800 420" className="block w-full fill-none stroke-current" strokeWidth={2.2} aria-hidden>
      {[270, 530].map((x) => (
        <g key={x}>
          {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={x} cy={210} r={14 + i * 22} />)}
          <circle cx={x} cy={210} r={9} className="fill-current" />
        </g>
      ))}
    </svg>
  );
}

// many physical qubits, one of them off
export function Grid() {
  return (
    <svg viewBox="0 0 400 190" className="block w-full fill-none stroke-current" strokeWidth={2} aria-hidden>
      {Array.from({ length: 55 }, (_, i) => {
        const x = i % 11, y = Math.floor(i / 11), odd = x === 7 && y === 2;
        return <rect key={i} x={26 + x * 32} y={20 + y * 31} width={26} height={26} className={(x + y) % 2 ? "fill-current" : undefined} transform={odd ? "rotate(20 263 95)" : undefined} />;
      })}
    </svg>
  );
}

export function Paper() {
  return (
    <svg viewBox="0 0 400 190" className="block w-full stroke-current" aria-hidden>
      <rect x={106} y={22} width={188} height={180} className="fill-white" strokeWidth={2} />
      {[90, 140, 130, 140, 70, 140, 120, 140, 60].map((w, i) => <path key={i} d={`M130 ${46 + i * 14}h${w}`} strokeWidth={i === 3 ? 11 : 3} />)}
    </svg>
  );
}
