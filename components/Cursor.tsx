"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const move = (event: MouseEvent) => {
      const cursor = cursorRef.current;
      if (!cursor) return;
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const target = (event.target as HTMLElement | null)?.closest("a,button,[data-cursor]");
      const label = target?.getAttribute("data-cursor") || (target ? "VIEW" : "");
      cursor.classList.toggle("cursor-active", Boolean(label));
      if (labelRef.current) labelRef.current.textContent = label;
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span ref={labelRef} /></div>;
}
