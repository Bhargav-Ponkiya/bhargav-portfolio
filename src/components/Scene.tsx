"use client";

import { useEffect, useRef, useState } from "react";
import type { Scene3D, Stage } from "@/three/stage";

const scenes: Record<string, () => Promise<{ create: (canvas: HTMLCanvasElement) => Scene3D }>> = {
  game: () => import("@/three/game"),
  stack: () => import("@/three/stack"),
  values: () => import("@/three/values"),
};

/**
 * A 3D canvas that loads when it is nearly on screen. The page has to make
 * sense without it: some browsers have no WebGL.
 */
export default function Scene({
  name,
  active = 0,
  className = "",
}: {
  name: keyof typeof scenes;
  active?: number;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(active);
  const [stage, setStage] = useState<Stage>();

  useEffect(() => {
    const element = canvas.current!;
    let gone = false;
    let mounted: Stage | undefined;
    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        try {
          const [{ mount }, { create }] = await Promise.all([
            import("@/three/stage"),
            scenes[name](),
            document.fonts.ready,
          ]);
          if (gone) return;
          mounted = mount(element, create);
          mounted.select(latest.current);
          setStage(mounted);
        } catch {
          // No WebGL: the page works without the picture.
          element.dispatchEvent(new Event("noscene"));
        }
      },
      { rootMargin: "700px" },
    );
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      mounted?.dispose();
    };
  }, [name]);

  useEffect(() => {
    latest.current = active;
    stage?.select(active);
  }, [active, stage]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        aria-hidden="true"
        ref={canvas} className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
