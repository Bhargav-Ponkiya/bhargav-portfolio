"use client";

import type { PointerEvent, ReactNode } from "react";

/** Turns its content slightly towards the mouse. */
export default function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const { style } = e.currentTarget;
    style.setProperty("--turn-x", `${(e.clientX - box.left) / box.width - 0.5}`);
    style.setProperty("--turn-y", `${(e.clientY - box.top) / box.height - 0.5}`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--turn-x");
    e.currentTarget.style.removeProperty("--turn-y");
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
