import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The pictures inside articles, imported by the page.mdx that shows them. One rule: orange (cta) is what the text is about.

const label = "fill-current stroke-none font-mono text-[22px]";
const hot = "fill-cta stroke-none";

// Below 1536px a picture sits in the text column. From there on it moves into the empty space to its right: a float pulled
// out of the column by its own width, so the text doesn't wrap and two pictures can't overlap (clear).
// Place them so that at most two are on one screen, and let little move: they should hook the reader, not distract.
function Figure({ box, alt, caption, className, children }: { box: string; alt: string; caption: string; className?: string; children: ReactNode }) {
  return (
    <figure className="my-7 2xl:float-right 2xl:clear-right 2xl:mt-1.5 2xl:-mr-[calc(var(--w)+3rem)] 2xl:mb-10 2xl:w-(--w) 2xl:[--w:min(30rem,calc(50vw-26rem))]">
      <svg viewBox={box} role="img" aria-label={alt} className={cn("blueprint-grid block w-full fill-none stroke-current", className)} strokeWidth={1.6}>{children}</svg>
      <figcaption className="mt-2.5 text-sm leading-normal text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

const T = 13; // plate thickness

// a dilution refrigerator: plates as [height in the drawing, radius], warmest first; signals run down the wires (`signal`, globals.css).
// paper = the colour behind it, which the plates cover the wires with
export function Machine({ plates, x: X, paper = "fill-blueprint", still = false }: { plates: number[][]; x: number; paper?: string; still?: boolean }) {
  const end = plates[plates.length - 1][0] + 15;
  return (
    <>
      <path d={`M${X - 34} ${end}v120h68v-120z`} className={paper} />
      <rect x={X - 24} y={end + 64} width={48} height={44} className={hot} />
      {[-15, -5, 5, 15].map((x) => <path key={x} d={`M${X + x} ${end}v64`} />)}
      {/* lowest plate first, so each one covers the tops of the rods under it */}
      {plates.map(([y, r], i) => {
        const [y2, r2] = plates[i + 1] ?? [];
        return (
          <g key={y}>
            {y2 && r2 && (
              <>
                {[-0.86, -0.8, 0.8, 0.86].map((f) => <path key={f} d={`M${X + f * r2} ${y + T}V${y2}`} />)}
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((j) => {
                  const d = `M${X + j * r2 * 0.13} ${y + T}V${y2}`;
                  return (
                    <g key={j}>
                      <path d={d} strokeWidth={1.2} />
                      {!still && j % 2 === 0 && <path d={d} strokeWidth={4} className="signal stroke-cta" style={{ animationDelay: `${-(i * 0.6 + (j + 4) * 0.25)}s` }} />}
                    </g>
                  );
                })}
              </>
            )}
            <path d={`M${X - r} ${y}v${T}a${r} ${r * 0.17} 0 0 0 ${2 * r} 0v${-T}`} className={paper} />
            <ellipse cx={X} cy={y} rx={r} ry={r * 0.17} className={paper} />
            <ellipse cx={X} cy={y} rx={r * 0.9} ry={r * 0.15} strokeWidth={0.8} />
          </g>
        );
      }).reverse()}
    </>
  );
}

// a chip with 16 qubits, one of them enlarged; `swing` (globals.css) moves the electrons
export function Chip() {
  const at = [0, 1, 2, 3];
  return (
    <Figure box="0 0 640 306" alt="Left: a chip with a grid of small circuits. Right: one circuit enlarged, two pieces of metal with a thin barrier, electrons swinging between them" caption="One qubit, enlarged. The orange dots are electrons, slowed down a lot, and the barrier is drawn far too thick.">
      <rect x={20} y={50} width={236} height={236} strokeWidth={2.4} className="fill-blueprint" />
      {at.flatMap((r) => at.map((c) => {
        const x = 36 + c * 56, y = 70 + r * 56;
        return (
          <g key={`${r} ${c}`}>
            <path d={`M${x} ${y}h15v24h-15zM${x + 21} ${y}h15v24h-15zM${x + 15} ${y + 12}h6`} />
            {/* the lines to its neighbours */}
            <path strokeWidth={1} d={`${c < 3 ? `M${x + 36} ${y + 12}h20` : ""}${r < 3 ? `M${x + 18} ${y + 12}v56` : ""}`} />
          </g>
        );
      }))}
      <g className="stroke-cta">
        <path d="M246 120L320 50M246 156L320 286" />
        <path d="M198 120h48v36h-48z" strokeWidth={3} />
        <path d="M320 50h300v236H320z" strokeWidth={3} className="fill-blueprint" />
      </g>
      <path d="M340 100h90v52h34v32h-34v52h-90zM600 100h-90v52h-34v32h34v52h90z" className="fill-code-bar" />
      <g className="swing">
        {[-28, -14, 0, 14, 28].map((x, i) => <circle key={x} cx={470 + x} cy={i % 2 ? 163 : 173} r={5} className={hot} />)}
      </g>
      <path d="M470 146V94" strokeWidth={1} />
      <g className={label} textAnchor="middle">
        <text x={138} y={36}>the chip</text>
        <text x={470} y={36} className="fill-cta">one qubit</text>
        <text x={470} y={84}>barrier</text>
        <text x={385} y={266}>metal</text>
        <text x={555} y={266}>metal</text>
      </g>
    </Figure>
  );
}

// the qubit's energies; the distances shrink upwards, much more here than in a real one. `jump` (globals.css) moves the dot
export function Energies() {
  return (
    <Figure box="0 0 640 296" alt="Four energies drawn as lines, 0 to 3, with smaller distances further up. A pulse fits exactly from 0 to 1 but overshoots 2" caption="The energies of one qubit. We only use 0 and 1. The difference between the distances is exaggerated here.">
      {[262, 172, 108, 66].map((y, i) => (
        <g key={y} opacity={i < 2 ? 1 : 0.6}>
          <path d={`M70 ${y}H330`} strokeWidth={i < 2 ? 3 : 1.6} />
          <text x={36} y={y + 7} className={label}>{i}</text>
        </g>
      ))}
      <path d="M250 262v-90m-8 12l8-12l8 12" strokeWidth={3} className="stroke-cta" />
      <path d="M250 172v-90" strokeDasharray="6 5" />
      <path d="M242 94l8-12l8 12" />
      <circle cx={130} cy={262} r={11} className={cn(hot, "jump")} />
      <g className={label}>
        <text x={70} y={34}>more energy ↑</text>
        <text x={356} y={224} className="fill-cta">pulse: fits 0 to 1</text>
        <text x={356} y={112}>same pulse:</text>
        <text x={356} y={140}>misses 2</text>
      </g>
    </Figure>
  );
}

// a line through points [x, y]
const line = (points: number[][]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;

// a pulse and noise on their way down the cable: each disc weakens both by the same factor
export function Cable() {
  return (
    <Figure box="0 0 640 300" alt="A pulse and noise getting weaker at every disc between the warm room and the chip" caption="Both get weaker at every disc. At the chip the pulse is just right, and the noise is too weak to matter.">
      {[62, 31, 15.5, 8].map((a, i) => {
        const x = 34 + i * 156;
        return (
          <g key={a}>
            <path className="stroke-cta" strokeWidth={3} d={line(Array.from({ length: 105 }, (_, k) => [x + k, 112 - a * Math.sin((k / 104) * 8 * Math.PI) * Math.sin((k / 104) * Math.PI)]))} />
            <path strokeWidth={2} d={line(Array.from({ length: 53 }, (_, k) => [x + k * 2, 222 + (((k * 37) % 11) - 5) * (a / 36)]))} />
            {i > 0 && <path d={`M${x - 32} 40h10v216h-10z`} className="fill-blueprint" />}
          </g>
        );
      })}
      <g className={label}>
        <text x={34} y={30}>warm room</text>
        <text x={320} y={30} textAnchor="middle">discs</text>
        <text x={606} y={30} textAnchor="end">chip</text>
        <text x={34} y={284} className="fill-cta">the pulse</text>
        <text x={166} y={284}>and the noise</text>
      </g>
    </Figure>
  );
}

// three waves on 250px; flip = the opposite moment
const wave = (x: number, y: number, height: number, flip = 1) => line(Array.from({ length: 126 }, (_, i) => [x + i * 2, y - flip * height * Math.sin((i / 125) * 6 * Math.PI)]));

export function Cancel() {
  return (
    <Figure box="0 0 640 332" alt="Two waves in step add up to a bigger one, two opposite waves cancel to a flat line" caption="Opposite waves leave nothing. A quantum program does that to the wrong answers.">
      <path d={wave(36, 72, 24) + wave(36, 142, 24) + wave(354, 72, 24) + wave(354, 142, 24, -1)} />
      <path d={`${wave(36, 238, 48)}M354 238h250`} strokeWidth={3} className="stroke-cta" />
      <path d="M320 50v30M320 135v80M320 265v40" strokeWidth={1} strokeDasharray="4 6" />
      <g className={label} textAnchor="middle">
        <text x={161} y={32}>in step</text>
        <text x={479} y={32}>opposite</text>
        <text x={320} y={114}>+</text>
        <text x={320} y={245}>=</text>
        <text x={161} y={316} className="fill-cta">add up</text>
        <text x={479} y={316} className="fill-cta">cancel</text>
      </g>
    </Figure>
  );
}

// the 101 qubits of Google's 2024 experiment (arXiv 2408.13687): 49 hold the information, 48 check, 4 clean up
const seven = [0, 1, 2, 3, 4, 5, 6], six = seven.slice(1);
const data = seven.flatMap((i) => seven.map((j) => [i, j]));
const checks = [
  ...six.flatMap((i) => six.map((j) => [i - 0.5, j - 0.5])),
  ...[0.5, 2.5, 4.5].flatMap((k) => [[k, -0.5], [k + 1, 6.5], [-0.5, k + 1], [6.5, k]]),
  [-0.5, -0.5], [6.5, 6.5], [-0.5, 6.5], [6.5, -0.5],
];
export function Many() {
  const at = ([i, j]: number[]) => ({ cx: 46 + i * 33, cy: 54 + j * 33 });
  return (
    <Figure box="0 0 640 306" alt="101 small qubits working as one, with one of them failing" caption="101 qubits, as in the experiment of 2024. Filled ones hold the information, empty ones mostly check.">
      {data.map((q) => <circle key={`${q}`} {...at(q)} r={7} className={`${q}` === "4,2" ? hot : "fill-current"} />)}
      {checks.map((q) => <circle key={`${q}`} {...at(q)} r={5} />)}
      <circle {...at([4, 2])} r={25} strokeWidth={3} className="stroke-cta" />
      <path d="M203 120H340" className="stroke-cta" />
      <path d="M290 204h44m-10-7l10 7l-10 7" strokeWidth={1} />
      <circle cx={392} cy={204} r={32} className="fill-current" />
      <g className={label}>
        <text x={350} y={114} className="fill-cta">one fails,</text>
        <text x={350} y={140} className="fill-cta">the others notice</text>
        <text x={440} y={198}>work as</text>
        <text x={440} y={224}>one qubit</text>
      </g>
    </Figure>
  );
}
