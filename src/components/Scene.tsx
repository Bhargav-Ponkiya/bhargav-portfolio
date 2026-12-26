"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Scene3D, Stage } from "@/three/stage";

const scenes: Record<string, () => Promise<{ create: () => Scene3D }>> = {
  hero: () => import("@/three/hero"),
  stack: () => import("@/three/stack"),
  values: () => import("@/three/values"),
};

/**
 * A 3D canvas that loads when it is nearly on screen. `children` is shown
 * until then, and stays if the browser has no WebGL.
 */
export default function Scene({
  name,
  active = 0,
  className = "",
  children,
}: {
  name: keyof typeof scenes;
  active?: number;
  className?: string;
  children?: ReactNode;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(active);
  const [stage, setStage] = useState<Stage>();

  useEffect(() => {
    const element = canvas.current!;
    const controller = new AbortController();
    let mounted: Stage | undefined;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const [{ mount }, { create }] = await Promise.all([
            import("@/three/stage"),
            scenes[name](),
            document.fonts.ready,
          ]);
          mounted = await mount(element, create, controller.signal);
          if (controller.signal.aborted) return mounted.dispose();
          mounted.select(latest.current);
          setStage(mounted);
        } catch {
          // No WebGL: the page works without the picture.
        }
      },
      { rootMargin: "700px" },
    );
    observer.observe(element);
    return () => {
      controller.abort();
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
      {children && (
        <div className={`h-full transition-opacity duration-300 ${stage ? "opacity-0" : ""}`}>{children}</div>
      )}
      <canvas
        aria-hidden="true"
        ref={canvas} className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
