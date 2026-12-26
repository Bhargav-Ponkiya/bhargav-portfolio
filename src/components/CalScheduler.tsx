"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const NAMESPACE = "portfolio-booking";
const warmed = new Set<string>();

// Loads the Cal.com script, and optionally one booking page's assets, ahead of
// the click so the scheduler opens faster.
export async function warmCal(slug?: string) {
  const key = slug ?? "script";
  if (warmed.has(key)) return;
  warmed.add(key);
  const cal = await getCalApi({ namespace: NAMESPACE });
  if (slug) cal("preload", { calLink: slug });
}

// Remount with a new `key` when the slug or theme changes.
export default function CalScheduler({
  slug,
  url,
  theme,
}: {
  slug: string;
  url: string;
  theme: "light" | "dark";
}) {
  const [isReady, setIsReady] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    const slowTimer = setTimeout(() => setIsSlow(true), 8000);

    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (cancelled) return;
      cal("ui", {
        theme,
        cssVarsPerTheme: {
          light: { "cal-brand": "#101211" },
          dark: { "cal-brand": "#f3f5f2" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      const listener = {
        action: "linkReady" as const,
        callback: () => setIsReady(true),
      };
      cal("on", listener);
      unsubscribe = () => cal("off", listener);
    });

    return () => {
      cancelled = true;
      clearTimeout(slowTimer);
      unsubscribe?.();
    };
  }, [theme]);

  return (
    <div className="relative min-h-[480px]" aria-busy={!isReady}>
      {!isReady && <CalSkeleton isSlow={isSlow} url={url} />}
      <div className={isReady ? undefined : "opacity-0"}>
        <Cal
          namespace={NAMESPACE}
          calLink={slug}
          style={{ width: "100%", overflow: "auto" }}
          config={{ layout: "month_view", theme }}
        />
      </div>
    </div>
  );
}

function CalSkeleton({ isSlow, url }: { isSlow: boolean; url: string }) {
  const bar = "rounded bg-[var(--line)] opacity-60 animate-pulse";
  return (
    <div className="absolute inset-0 z-10 flex flex-col">
      <div
        aria-hidden="true"
        className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-6 rounded-lg border border-[var(--line)] p-5 overflow-hidden"
      >
        <div className="hidden sm:flex sm:col-span-4 flex-col gap-4">
          <div className={`${bar} h-10 w-10 rounded-full`} />
          <div className={`${bar} h-4 w-2/3`} />
          <div className={`${bar} h-6 w-5/6`} />
          <div className={`${bar} h-4 w-1/2`} />
        </div>
        <div className="sm:col-span-8">
          <div className={`${bar} h-5 w-36 mb-6`} />
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }, (_, i) => (
              <div key={i} className={`${bar} aspect-square max-h-12 w-full`} />
            ))}
          </div>
        </div>
      </div>
      <p role="status" className="pt-3 text-sm text-center text-[var(--soft)]">
        {isSlow ? (
          <>
            Still loading.{" "}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Book on Cal.com instead
            </a>
          </>
        ) : (
          "Loading available times…"
        )}
      </p>
    </div>
  );
}
