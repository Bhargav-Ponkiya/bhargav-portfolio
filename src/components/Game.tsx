"use client";

import { useEffect, useRef, useState } from "react";
import type { GameStatus } from "@/three/game";
import Scene from "./Scene";

const BEST = "launch-best";

/** The floor of the first screen: a small game about the headline. */
export default function Game() {
  const root = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<GameStatus>();
  const [result, setResult] = useState("");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const element = root.current!;
    const onGame = (e: Event) => {
      const { detail } = e as CustomEvent<GameStatus>;
      setStatus(detail);
      if (!detail.seconds) return;
      let best = detail.seconds;
      try {
        best = Math.min(best, Number(localStorage.getItem(BEST)) || Infinity);
        localStorage.setItem(BEST, String(best));
      } catch {
        // Private windows may refuse storage. The game works without a record.
      }
      const seconds = detail.seconds.toFixed(1);
      setResult(best < detail.seconds ? `Launched in ${seconds} s. Your best: ${best.toFixed(1)} s.` : `Launched in ${seconds} s. That’s your best!`);
    };
    // The canvas sends these events. They don't bubble, so catch them on the way down.
    const onMissing = () => setMissing(true);
    element.addEventListener("game", onGame, true);
    element.addEventListener("noscene", onMissing, true);
    return () => {
      element.removeEventListener("game", onGame, true);
      element.removeEventListener("noscene", onMissing, true);
    };
  }, []);

  return (
    <div ref={root} hidden={missing} className="game">
      <Scene name="game" className="game-canvas" />
      <div
        data-floor
        tabIndex={status ? 0 : -1}
        role="group"
        aria-label="Mini game: move the ball with the arrow keys, collect five parts and launch the rocket"
        className="game-floor"
      >
        {status && (
          <p className="game-hint motion-reduce:hidden">
            {result || (
              <>
                <span className="hidden [@media(hover:hover)]:inline">Move the mouse here</span>
                <span className="[@media(hover:hover)]:hidden">Tap a part</span> to roll the ball. Collect the
                parts, avoid the bugs, launch the product.
              </>
            )}{" "}
            <strong className="whitespace-nowrap font-semibold text-ink">
              {status.parts} of {status.total}
            </strong>
          </p>
        )}
      </div>
    </div>
  );
}
