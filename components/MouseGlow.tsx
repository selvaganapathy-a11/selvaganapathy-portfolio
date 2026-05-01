"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      aria-hidden="true"
    >
      <div
        className="absolute h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-[120px] transition-transform duration-150 ease-out"
        style={{
          transform: `translate(${position.x - 160}px, ${position.y - 160}px)`,
        }}
      />
    </div>
  );
}