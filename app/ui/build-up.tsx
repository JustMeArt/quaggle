"use client";

import { useEffect, useRef, type ReactNode } from "react";

// A drawing that builds itself up once, when it scrolls into view (`build-up` in globals.css).
// Only hidden (data-wait) once we know it is off screen, so without JavaScript it is simply there.
export function BuildUp({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-wait", !entry.isIntersecting);
      if (entry.isIntersecting) seen.disconnect();
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return <div ref={ref} className="build-up">{children}</div>;
}
