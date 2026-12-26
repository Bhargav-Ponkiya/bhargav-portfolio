"use client";

import { useEffect, useRef, useState } from "react";
import CalScheduler, { warmCal } from "./CalScheduler";
import { profile } from "@/content/profile";
import { regions } from "@/lib/regions";

const calls = [
  { slug: "bhargav-ponkiya-nbumta/15min", label: "15 minutes", desc: "Meet and see if we fit" },
  { slug: "bhargav-ponkiya-nbumta/30min", label: "30 minutes", desc: "Go through your project" },
];

const whatsapp = `${profile.whatsapp}?text=${encodeURIComponent(
  "Hi Bhargav, I saw your portfolio and want to talk about a project."
)}`;

export default function Contact() {
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const openedBy = useRef<HTMLElement | null>(null);

  // Fetch the Cal.com script only when the visitor gets near this section.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        warmCal();
        observer.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Any link to #book opens the 15-minute calendar right away.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href="#book"]');
      if (link) setSelected(calls[0].slug);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (selected) calendarRef.current?.scrollIntoView({ block: "start" });
  }, [selected]);

  const close = () => {
    setSelected(null);
    openedBy.current?.focus();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section block-lime"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <h2 id="contact-title" className="section-title">
          Tell me what you’re building
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-soft">
          Have a product to build or a problem to solve? Pick a time, or write to me. I’m
          always happy to talk about interesting projects.
        </p>

        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
          <div id="book">
            <h3 className="text-2xl">Book a call</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {calls.map((call) => {
                const isOpen = selected === call.slug;
                return (
                  <button
                    key={call.slug}
                    type="button"
                    aria-expanded={isOpen}
                    onPointerEnter={() => warmCal(call.slug)}
                    onFocus={() => warmCal(call.slug)}
                    onClick={(e) => {
                      openedBy.current = e.currentTarget;
                      setSelected(isOpen ? null : call.slug);
                    }}
                    className={`rounded-lg border-[1.5px] p-5 text-left transition-colors ${
                      isOpen
                        ? "border-ink bg-ink text-page"
                        : "border-ink hover:bg-ink hover:text-page"
                    }`}
                  >
                    <span className="block text-xl font-bold">{call.label}</span>
                    <span className="block">{call.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

        {selected && (
          <div
            ref={calendarRef}
            className="rounded-lg bg-white p-3 [--line:#d5d9d4] sm:p-6 lg:order-last lg:col-span-2"
          >
            <CalScheduler
              key={selected}
              slug={selected}
              url={`https://cal.com/${selected}`}
              theme="light"
            />
            <div className="mt-4 flex flex-wrap justify-between gap-x-6">
              <a
                href={`https://cal.com/${selected}`}
                target="_blank"
                rel="noopener"
                className="link py-2"
              >
                Open in Cal.com
              </a>
              <button type="button" onClick={close} className="link py-2">
                Close
              </button>
            </div>
          </div>
        )}

          <div>
            <h3 className="text-2xl">Write to me</h3>
            <ul className="mt-4 space-y-1 text-lg">
              <li className="flex flex-wrap items-center gap-x-4">
                <a className="link py-2" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button type="button" onClick={copyEmail} className="py-2 text-base text-soft hover:text-ink">
                  <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
              </li>
              <li>
                <a className="link inline-block py-2" href={whatsapp} target="_blank" rel="noopener">
                  WhatsApp {profile.phone}
                </a>
              </li>
              <li>
                <a className="link inline-block py-2" href={profile.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="text-2xl">Good times to talk</h3>
          <p className="mt-2 text-soft">In your own time zone.</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 sm:gap-x-10 lg:grid-cols-3">
            {regions.map((r) => (
              <div key={r.name} className="border-t border-line py-3">
                <dt className="font-semibold">{r.name}</dt>
                <dd className="text-soft">{r.window}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
