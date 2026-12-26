"use client";

import { useEffect } from "react";

const HEALTH = [
  "https://pulseboard-snnn.onrender.com/health",
  "https://debrief-api-vha3.onrender.com/api/health",
];

// The two demo servers sleep on free hosting. The first sign of a real visitor
// wakes them, so they are usually ready by the time a demo is opened.
export default function WakeServers() {
  useEffect(() => {
    const events = ["scroll", "pointermove", "touchstart", "keydown"] as const;
    const controller = new AbortController();
    const wake = () => {
      controller.abort();
      for (const url of HEALTH)
        fetch(url, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer" }).catch(() => {});
    };
    for (const e of events)
      window.addEventListener(e, wake, { once: true, passive: true, signal: controller.signal });
    return () => controller.abort();
  }, []);
  return null;
}
