"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";

export default function ThemeToggle({ labelled = false }) {
  const next = useTheme() === "dark" ? "light" : "dark";
  const Icon = next === "dark" ? Moon : Sun;
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={labelled ? undefined : `Switch to ${next} theme`}
      className={
        labelled
          ? "flex w-full items-center gap-3 py-3 text-lg font-medium"
          : "grid h-11 w-11 place-items-center rounded-md hover:bg-tint"
      }
    >
      <Icon className="h-5 w-5" />
      {labelled && `Switch to ${next} theme`}
    </button>
  );
}
