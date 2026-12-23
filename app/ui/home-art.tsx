import type { CSSProperties, ReactNode } from "react";

// The drawings on the home, courses and article pages: dark lines on a flat colour, all in currentColor. Decoration, so hidden from screen readers.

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

// article pictures, all 400 x 210; in a taller or wider box they fill it and get cropped
const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" className="block aspect-[400/210] w-full fill-none stroke-current" strokeWidth={1.6} aria-hidden>{children}</svg>
);
const ink = "fill-current";

// two sources, their rings crossing; inside `ripples` (globals.css) the rings move outwards
export function Waves() {
  return (
    <Art>
      {[135, 265].map((x) => (
        <g key={x}>
          {Array.from({ length: 27 }, (_, i) => <circle key={i} cx={x} cy={105} r={7 + i * 11} style={{ "--r": `${7 + i * 11}px` } as CSSProperties} />)}
          <circle cx={x} cy={105} r={5} className={ink} />
        </g>
      ))}
    </Art>
  );
}

// the same qubit four ways: sphere, arrow, coin, two bars
export function Ways() {
  return (
    <Art>
      <circle cx={62} cy={105} r={36} />
      <ellipse cx={62} cy={105} rx={36} ry={11} strokeDasharray="4 4" />
      <path d="M62 105L82 80" strokeWidth={3} />
      <circle cx={82} cy={80} r={5} className={ink} />
      <path d="M118 141h72M124 147V69" />
      <path d="M124 141L171 88M171 88l-3 13M171 88l-13 4" strokeWidth={3} />
      <path d="M182 141A58 58 0 0 0 124 83" strokeDasharray="4 4" />
      <ellipse cx={244} cy={105} rx={22} ry={36} />
      <path d="M252 71.5c14 8 14 59 0 67M244 69h8M244 141h8" />
      <path d="M244 92v26" strokeWidth={3} />
      <path d="M302 141h72" />
      <path d="M312 141V95h20v46zM344 141V73h20v68z" className={ink} />
    </Art>
  );
}

// many physical qubits, one of them off
export function Grid() {
  return (
    <Art>
      {Array.from({ length: 55 }, (_, i) => {
        const x = i % 11, y = Math.floor(i / 11), odd = x === 7 && y === 2;
        return <rect key={i} x={26 + x * 32} y={30 + y * 31} width={26} height={26} className={(x + y) % 2 ? ink : undefined} transform={odd ? "rotate(20 263 105)" : undefined} />;
      })}
    </Art>
  );
}

// a Bell state counted on a simulator (only 00 and 11) and on a real chip (some 01 and 10 too)
export function Bench() {
  return (
    <Art>
      <path d="M200 0V210" strokeDasharray="5 5" />
      {[[41, 110, 0, 0, 110], [241, 96, 17, 11, 88]].map(([x, ...heights]) => (
        <g key={x}>
          <path d={`M${x - 10} 165h140`} />
          {heights.map((h, i) => <rect key={i} x={x + i * 32} y={165 - h} width={22} height={h} className={ink} />)}
        </g>
      ))}
    </Art>
  );
}

// superconducting circuit, ions in a trap, atoms in a grid, photons at a beam splitter
export function Kinds() {
  return (
    <Art>
      <path d="M53 69h18v27h27v18H71v27H53v-27H26V96h27z" />
      <path d="M55 99h14v12H55z" className={ink} />
      <path d="M118 80h72M118 130h72" />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={126 + i * 14} cy={105} r={4} className={ink} />)}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={215 + (i % 4) * 20} cy={75 + Math.floor(i / 4) * 20} r={6} className={i % 3 ? ink : undefined} />)}
      <path d="M300 105h36l36-34M336 105l36 34M336 80v50" />
      <circle cx={314} cy={105} r={5} className={ink} />
      <circle cx={358} cy={84} r={5} className={ink} />
    </Art>
  );
}

// how far things are: steps taken, the point we're at, steps still open
export function Steps() {
  return (
    <Art>
      <path d="M10 180h380M240 108v72" />
      <path d="M20 180h60v-28h60v-28h60v-28h40" strokeWidth={3} />
      <path d="M240 96h20V68h60V40h70" strokeWidth={3} strokeDasharray="7 7" />
      <circle cx={240} cy={96} r={8} className={ink} />
    </Art>
  );
}

export function Paper() {
  return (
    <Art>
      <rect x={106} y={24} width={188} height={200} className="fill-white" />
      {[90, 140, 130, 140, 70, 140, 120, 140, 60, 140, 130].map((w, i) => <path key={i} d={`M130 ${48 + i * 15}h${w}`} strokeWidth={i === 3 ? 11 : 3} />)}
    </Art>
  );
}
