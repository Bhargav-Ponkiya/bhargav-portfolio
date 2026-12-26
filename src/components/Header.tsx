"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import ThemeToggle from "./ThemeToggle";

const links = [
  { name: "Experience", href: "#experience" },
  { name: "How I work", href: "#how-i-work" },
  { name: "Tech stack", href: "#stack" },
  { name: "Projects", href: "#projects" },
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
];

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#main" className="whitespace-nowrap font-bold tracking-tight [font-stretch:114%]">
          {profile.name}
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                {...external(l.href)}
                className="whitespace-nowrap rounded-md px-2.5 py-2 xl:px-3 font-medium hover:bg-tint"
              >
                {l.name}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <a href="#contact" className="button button-solid min-h-11 px-4 py-1.5">
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            className="grid h-11 w-11 place-items-center rounded-md hover:bg-tint lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <nav
        id="menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-page lg:hidden"
      >
        <ul className="wrap py-2">
          {links.map((l) => (
            <li key={l.name}>
              <a
                href={l.href}
                {...external(l.href)}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg font-medium"
              >
                {l.name}
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle labelled />
          </li>
        </ul>
      </nav>
    </header>
  );
}
