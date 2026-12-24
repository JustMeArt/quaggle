import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The pictures inside articles, imported by the page.mdx that shows them. One rule: orange (cta) is what the text is about.

const label = "fill-current stroke-none font-mono text-[22px]";
const hot = "fill-cta stroke-none";

// Below 1536px a picture sits in the text column. From there on it moves into the empty space beside it: a float pulled
// out of the column by its own width, so the text doesn't wrap and two pictures on one side can't overlap (clear).
function Figure({ side, box, alt, caption, className, children }: { side: "left" | "right"; box: string; alt: string; caption: string; className?: string; children: ReactNode }) {
  return (
    <figure
      className={cn(
        "my-7 2xl:mt-1.5 2xl:mb-10 2xl:w-(--w) 2xl:[--w:min(30rem,calc(50vw-26rem))]",
        side === "left" ? "2xl:float-left 2xl:clear-left 2xl:-ml-[calc(var(--w)+3rem)]" : "2xl:float-right 2xl:clear-right 2xl:-mr-[calc(var(--w)+3rem)]",
      )}
    >
      <svg viewBox={box} role="img" aria-label={alt} className={cn("blueprint-grid block w-full fill-none stroke-current", className)} strokeWidth={1.6}>{children}</svg>
      <figcaption className="mt-2.5 text-sm leading-normal text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

const T = 13; // plate thickness

// a dilution refrigerator: plates as [height in the drawing, radius], warmest first; signals run down the wires (`signal`, globals.css)
export function Machine({ plates, x: X }: { plates: number[][]; x: number }) {
  const end = plates[plates.length - 1][0] + 15;
  return (
    <>
      <path d={`M${X - 34} ${end}v120h68v-120z`} />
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
                      {j % 2 === 0 && <path d={d} strokeWidth={4} className="signal stroke-cta" style={{ animationDelay: `${-(i * 0.6 + (j + 4) * 0.25)}s` }} />}
                    </g>
                  );
                })}
              </>
            )}
            <path d={`M${X - r} ${y}v${T}a${r} ${r * 0.17} 0 0 0 ${2 * r} 0v${-T}`} className="fill-blueprint" />
            <ellipse cx={X} cy={y} rx={r} ry={r * 0.17} className="fill-blueprint" />
            <ellipse cx={X} cy={y} rx={r * 0.9} ry={r * 0.15} strokeWidth={0.8} />
          </g>
        );
      }).reverse()}
    </>
  );
}

export function Fridge() {
  return (
    <Figure side="right" box="0 0 640 600" className="max-h-104" alt="Drawing of the fridge: discs hanging below each other from a warm lid, cables running down through them, and a small chip at the bottom" caption="The orange square is the computer. Everything above it is fridge and cables.">
      <Machine x={235} plates={[[50, 215], [165, 190], [265, 165], [355, 142], [435, 120]]} />
      {([[56, 456, "warm lid"], [225, 293, "cables"], [361, 385, "cold discs"]] as const).map(([y, x, name]) => (
        <g key={name}>
          <path d={`M${x} ${y}H468`} strokeWidth={1} />
          <text x={478} y={y + 7} className={label}>{name}</text>
        </g>
      ))}
      <path d="M265 538H468" className="stroke-cta" />
      <text x={478} y={545} className={cn(label, "fill-cta")}>the chip</text>
    </Figure>
  );
}

// a chip with 16 qubits, one of them enlarged; `swing` (globals.css) moves the electrons
export function Chip() {
  const at = [0, 1, 2, 3];
  return (
    <Figure side="left" box="0 0 640 306" alt="Left: a chip with a grid of small circuits. Right: one circuit enlarged, two pieces of metal with a thin barrier, electrons swinging between them" caption="One qubit, enlarged. The orange dots are electrons, slowed down a lot, and the barrier is drawn far too thick.">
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
    <Figure side="right" box="0 0 640 296" alt="Four energies drawn as lines, 0 to 3, with smaller distances further up. A pulse fits exactly from 0 to 1 but overshoots 2" caption="The energies of one qubit. We only use 0 and 1. The difference between the distances is exaggerated here.">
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
