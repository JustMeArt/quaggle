"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const result = [4, 0, 4];
const settled = result.map((digit) => ({ digit, set: true }));
const settlesAt = (i: number) => 12 + i * 7; // in ticks of 70ms, one digit after the other

// The 404 page's big digits: random until they're "measured", and then always 404
export function Measured() {
  const [cells, setCells] = useState(settled);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const measure = useCallback(() => {
    clearInterval(timer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    timer.current = setInterval(() => {
      tick++;
      setCells(result.map((digit, i) => (tick >= settlesAt(i) ? { digit, set: true } : { digit: Math.floor(Math.random() * 10), set: false })));
      if (tick >= settlesAt(result.length - 1)) clearInterval(timer.current);
    }, 70);
  }, []);

  useEffect(() => {
    measure();
    return () => clearInterval(timer.current);
  }, [measure]);

  return (
    <>
      <div role="img" aria-label="404" className="grid grid-cols-3 gap-2">
        {cells.map(({ digit, set }, i) => (
          <span key={i} className={cn("grid h-[1.12em] place-items-center overflow-hidden border-2 border-mint pb-[.08em] font-pixel text-[clamp(5.6rem,23vw,17rem)] leading-none", set ? "bg-mint text-cta-foreground" : "text-mint")}>{digit}</span>
        ))}
      </div>
      <div className="grid items-end gap-x-15 gap-y-6 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-[clamp(2.1rem,4.8vw,3.6rem)] leading-[1.12] font-light tracking-tight text-balance">We looked. Nothing here.</h1>
          <p className="mt-3 max-w-[46ch] text-muted-foreground">Before you opened it, this address could have been anything. Now it&apos;s 404. Measuring again won&apos;t change that.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/courses" className={cn(buttonVariants({ variant: "cta" }), "h-13 gap-7 px-5 text-base")}>All courses <span aria-hidden>→</span></Link>
          <Button variant="outline" onClick={measure} className="h-13 border-current px-5 text-base font-semibold dark:border-current dark:bg-transparent">Measure again</Button>
        </div>
      </div>
    </>
  );
}
