"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { land } from "@/lib/slits";
import { cn } from "@/lib/utils";

// The home page's three openings. They take turns: the progress line under the current one is a CSS animation
// (`turn`, 30s, globals.css) and its end moves on to the next. No line, no turn: that's how Pause and reduced motion work.
const names = ["One dot at a time", "Colder than space", "Until you look"];
const wrap = "mx-auto w-full max-w-6xl px-4";
const title = "text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[1.1] font-light tracking-tight text-balance";
const action = "h-13 px-5 text-base";

export function Openings() {
  const [open, setOpen] = useState(0);
  const [held, setHeld] = useState(false);
  const hold = () => setHeld(true); // someone is playing with it: don't switch away
  const slides = [Dots, Machine, Cells];

  return (
    <section aria-label="Introduction" className="border-b border-blueprint-muted/30 bg-blueprint text-blueprint-foreground">
      {/* all in one grid cell, so the page keeps its height when they change */}
      <div className="grid">
        {slides.map((Slide, i) => (
          <div key={i} className={cn("relative min-w-0 overflow-hidden transition-[opacity,visibility] duration-500 [grid-area:1/1]", i !== open && "invisible opacity-0")}>
            <Slide on={i === open} hold={hold} />
          </div>
        ))}
      </div>
      <div className={cn(wrap, "flex gap-3 pb-5 text-left text-xs sm:gap-4 sm:text-sm")}>
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)} className="relative flex-1 cursor-pointer border-t-2 border-blueprint-foreground/30 py-3 text-left aria-pressed:font-semibold">
            {i === open && (
              <i
                aria-hidden
                onAnimationEnd={() => setOpen((i + 1) % names.length)}
                className="turn absolute -top-0.5 left-0 h-0.5 w-full bg-cta"
                style={{ animationPlayState: held ? "paused" : "running" }}
              />
            )}
            {name}
          </button>
        ))}
        <button type="button" onClick={() => setHeld(!held)} className="w-12 cursor-pointer py-3 text-right motion-reduce:hidden">
          {held ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}

type Slide = { on: boolean; hold: () => void };

const Start = ({ quiet = false }: { quiet?: boolean }) => (
  <Link href="/courses" className={cn(buttonVariants({ variant: quiet ? "ghost" : "cta" }), action, "gap-7", quiet && ghost)}>
    Start learning <span aria-hidden>→</span>
  </Link>
);
const ghost = "border-current hover:bg-blueprint-foreground hover:text-blueprint dark:hover:bg-blueprint-foreground";

// Runs draw(context, width, height, seconds since the last frame) on every frame while `on`, at the screen's sharpness.
// With reduced motion it draws one still picture (dt = 0), and again when the size changes.
type Draw = (g: CanvasRenderingContext2D, w: number, h: number, dt: number) => void;
function animate(canvas: HTMLCanvasElement, draw: Draw) {
  const g = canvas.getContext("2d")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, last = 0, frame = 0;
  const size = new ResizeObserver(() => {
    ({ width: w, height: h } = canvas.getBoundingClientRect());
    canvas.width = w * devicePixelRatio;
    canvas.height = h * devicePixelRatio;
    g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    draw(g, w, h, 0);
  });
  size.observe(canvas);
  const loop = (now: number) => {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    if (canvas.getBoundingClientRect().bottom > 0) draw(g, w, h, dt); // scrolled past: rest
    frame = requestAnimationFrame(loop);
  };
  if (!still) frame = requestAnimationFrame(loop);
  return () => {
    size.disconnect();
    cancelAnimationFrame(frame);
  };
}
const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const colours = (canvas: HTMLCanvasElement) => {
  const css = getComputedStyle(canvas);
  return { ink: css.color, pop: css.getPropertyValue("--cta"), dark: css.getPropertyValue("--cta-foreground"), font: css.fontFamily };
};

const MAX = 9000; // dots on the screen; from then on each new one replaces the oldest

function Dots({ on, hold }: Slide) {
  const ref = useRef<HTMLCanvasElement>(null);
  // age: seconds the picture has been building up when it starts
  const [slits, setSlits] = useState({ two: true, age: 0 });

  useEffect(() => {
    if (!on || !ref.current) return;
    const { ink, pop } = colours(ref.current);
    const still = isStill();
    const dots: [number, number][] = [];
    let flashes: { dot: [number, number]; t: number }[] = [];
    let age = still ? 99 : slits.age;
    let owed = 0;

    const grow = (dt: number) => {
      age += dt;
      // slow enough at first to see single dots, then faster; full after about 25 seconds
      let n = Math.min(MAX, 14 * age * age + 8 * age) - dots.length;
      if (dots.length >= MAX) {
        owed += dt * 90;
        n = Math.floor(owed);
        owed -= n;
      }
      for (let i = 0; i < n; i++) {
        const dot: [number, number] = [(land(slits.two) + 1) / 2, Math.random()];
        dots.push(dot);
        if (dt && flashes.length < 45) flashes.push({ dot, t: 0 });
      }
      if (dots.length > MAX) dots.splice(0, dots.length - MAX);
      flashes = flashes.map((f) => ({ ...f, t: f.t + dt })).filter((f) => f.t < 0.6);
    };

    return animate(ref.current, (g, w, h, dt) => {
      grow(dt);
      const snap = (v: number) => Math.round(v / 3) * 3; // 3px grid, like the pixel logo
      g.clearRect(0, 0, w, h);
      g.fillStyle = ink;
      for (const [x, y] of dots) g.fillRect(snap(x * w), snap(y * h), 3, 3);
      g.fillStyle = pop;
      for (const { dot: [x, y], t } of flashes) {
        const s = Math.ceil((1 - t / 0.6) * 6) * 3;
        g.fillRect(snap(x * w) - (s - 3) / 2, snap(y * h) - (s - 3) / 2, s, s);
      }
    });
  }, [on, slits]);

  return (
    <div className="flex h-full flex-col">
      <div className={cn(wrap, "grid items-end gap-x-12 gap-y-6 pt-12 pb-9 md:grid-cols-[1.5fr_1fr]")}>
        <h1 className={title}>Each dot lands at random. Together they draw a wave.</h1>
        <div>
          <p className="mb-7 text-lg">Particles, sent one at a time through two slits. Learn why this happens, starting from zero.</p>
          <div className="flex flex-wrap gap-3">
            <Start />
            <Button variant="ghost" className={cn(action, ghost)} onClick={() => { hold(); setSlits({ two: !slits.two, age: 4 }); }}>
              {slits.two ? "Close one slit" : "Open both slits"}
            </Button>
          </div>
        </div>
      </div>
      <div className="relative min-h-90 flex-1">
        <canvas ref={ref} role="img" aria-label={slits.two ? "Dots building up the stripes of the double-slit experiment" : "Dots building up one wide band without stripes"} className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}

// [height in the drawing, radius, temperature], warmest plate first
const plates: [number, number, string][] = [[50, 215, "50 K"], [185, 190, "4 K"], [305, 165, "0.8 K"], [410, 142, "0.1 K"], [505, 120, "0.015 K"]];
const X = 235; // middle of the machine
const T = 13; // plate thickness

// a dilution refrigerator, drawn like a blueprint; signals run down the wires (`signal`, globals.css)
function Machine() {
  const label = "fill-current stroke-none font-mono text-xl";
  return (
    <div className="blueprint-grid flex h-full items-center">
      <div className={cn(wrap, "grid items-center gap-6 py-10 md:grid-cols-[1fr_1.05fr]")}>
        <div>
          <h1 className={title}>Colder than outer space.</h1>
          <p className="mt-5 mb-7 max-w-[46ch] text-lg">That is where many quantum computers do their work. Learn what happens on the chip at the bottom, starting from zero.</p>
          <Start />
        </div>
        <svg viewBox="0 0 640 660" role="img" aria-label="Line drawing of a quantum computer's cooling system, colder at each level down, the chip at the bottom" className="max-h-160 w-full fill-none stroke-current" strokeWidth={1.6}>
          <path d={`M${X - 34} 520V640H${X + 34}V520Z`} />
          <rect x={X - 24} y={584} width={48} height={44} className="fill-cta stroke-none" />
          {[-15, -5, 5, 15].map((x) => <line key={x} x1={X + x} y1={520} x2={X + x} y2={584} />)}
          <line x1={X + 42} y1={606} x2={496} y2={606} strokeWidth={1} />
          <text x={506} y={613} className={label}>the chip</text>
          {/* lowest plate first, so each one covers the tops of the rods under it */}
          {plates.map(([y, r, temp], i) => {
            const [y2, r2] = plates[i + 1] ?? [];
            return (
              <g key={temp}>
                {y2 && r2 && (
                  <>
                    {[-0.86, -0.8, 0.8, 0.86].map((f) => <line key={f} x1={X + f * r2} y1={y + T} x2={X + f * r2} y2={y2} />)}
                    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((j) => {
                      const at = { x1: X + j * r2 * 0.13, x2: X + j * r2 * 0.13, y1: y + T, y2 };
                      return (
                        <g key={j}>
                          <line {...at} strokeWidth={1.2} />
                          {j % 2 === 0 && <line {...at} strokeWidth={4} className="signal stroke-cta" style={{ animationDelay: `${-(i * 0.6 + (j + 4) * 0.25)}s` }} />}
                        </g>
                      );
                    })}
                  </>
                )}
                <path d={`M${X - r} ${y}v${T}a${r} ${r * 0.17} 0 0 0 ${2 * r} 0v${-T}`} className="fill-blueprint" />
                <ellipse cx={X} cy={y} rx={r} ry={r * 0.17} className="fill-blueprint" />
                <ellipse cx={X} cy={y} rx={r * 0.9} ry={r * 0.15} strokeWidth={0.8} />
                <line x1={X + r + 8} y1={y + 6} x2={496} y2={y + 6} strokeWidth={1} />
                <text x={506} y={y + 13} className={label}>{temp}</text>
              </g>
            );
          }).reverse()}
        </svg>
      </div>
    </div>
  );
}

const CELL = 30;
// a slow wave over the cells: the chance that the cell at x, y reads 1
const cell = (x: number, y: number, t: number) =>
  0.5 + 0.5 * Math.sin(x * 0.24 + Math.sin(y * 0.21 + t * 0.5) * 1.7 + t * 0.35) * Math.cos(y * 0.17 - x * 0.06 + t * 0.22);

function Cells({ on, hold }: Slide) {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0); // kept between measuring and starting again
  const [read, setRead] = useState(false);

  useEffect(() => {
    if (!on || !ref.current) return;
    const { ink, pop, dark, font } = colours(ref.current);
    // one random number per cell: below its chance it reads 1. Drawn once, so a measured cell keeps its answer
    const luck = new Map<string, number>();
    const measured = (x: number, y: number) => {
      const key = `${x},${y}`;
      if (!luck.has(key)) luck.set(key, Math.random());
      return luck.get(key)! < cell(x, y, time.current);
    };

    const draw: Draw = (g, w, h, dt) => {
      if (read && dt) return; // settled, nothing moves
      time.current += dt;
      g.clearRect(0, 0, w, h);
      g.font = `600 17px ${font}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      for (let y = 0; y * CELL < h; y++) {
        for (let x = 0; x * CELL < w; x++) {
          const box = [x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2] as const;
          if (!read) {
            g.fillStyle = ink;
            g.globalAlpha = cell(x, y, time.current) ** 2 * 0.8;
            g.fillRect(...box);
            continue;
          }
          const one = measured(x, y);
          g.globalAlpha = one ? 1 : 0.6;
          g.fillStyle = pop;
          if (one) g.fillRect(...box);
          g.fillStyle = one ? dark : ink;
          g.fillText(one ? "1" : "0", (x + 0.5) * CELL, (y + 0.5) * CELL + 1);
        }
      }
      g.globalAlpha = 1;
    };
    return animate(ref.current, draw);
  }, [on, read]);

  return (
    <div className="flex h-full min-h-180 flex-col justify-end">
      <canvas ref={ref} role="img" aria-label={read ? "Every cell now reads 0 or 1" : "A field of cells, each somewhere between 0 and 1"} className="absolute inset-0 size-full font-mono" />
      <div className={wrap}>
        {/* the ::before carries the panel's colour on to the left edge of the screen */}
        <div className="relative w-fit max-w-3xl bg-blueprint pt-9 pr-6 pb-10 before:absolute before:inset-y-0 before:right-full before:w-screen before:bg-blueprint sm:pr-14">
          <h1 className={title}>Between 0 and 1, until you look.</h1>
          <p className="mt-5 mb-7 text-lg">Brighter cells are more likely to read 1. Measure them, then learn what you just did.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="cta" className={action} onClick={() => { hold(); setRead(!read); }}>{read ? "Start again" : "Measure"}</Button>
            <Start quiet />
          </div>
        </div>
      </div>
    </div>
  );
}
