"use client";

import { useEffect, useRef, useState } from "react";

/** Which child of the list is at the middle of the screen. */
export function useActiveStep<T extends HTMLElement>() {
  const list = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = [...list.current!.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target));
      },
      // On a phone the picture covers the top, so the line sits lower.
      { rootMargin: innerWidth < 1024 ? "-68% 0px -31% 0px" : "-50% 0px -49% 0px" },
    );
    for (const step of steps) observer.observe(step);
    return () => observer.disconnect();
  }, []);

  return [list, active, setActive] as const;
}
