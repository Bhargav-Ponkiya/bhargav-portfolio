"use client";

import { useEffect, useRef, useState } from "react";
import type { Tile as Tile3D } from "@/three/gallery";

const sets: Record<string, () => Promise<{ create: (index: number) => Tile3D }>> = {
  values: () => import("@/three/values"),
  stack: () => import("@/three/stack"),
};

/** A small 3D object beside a text. It loads when it is nearly on screen, and goes away without WebGL. */
export default function Tile({ set, index, className = "" }: { set: string; index: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    let gone = false;
    let remove: (() => void) | undefined;
    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        try {
          const [{ show }, { create }] = await Promise.all([
            import("@/three/gallery"),
            sets[set](),
            document.fonts.ready,
          ]);
          if (!gone) remove = show(element, () => create(index));
        } catch {
          setFailed(true);
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      remove?.();
    };
  }, [set, index]);

  if (failed) return null;
  return (
    <div className={`tile ${className}`}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
