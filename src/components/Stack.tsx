"use client";

import { stack } from "@/content/experience";
import Scene from "./Scene";
import { useActiveStep } from "./useActiveStep";

export default function Stack() {
  const [list, active, setActive] = useActiveStep<HTMLDListElement>();
  return (
    <section id="stack" className="section block-night" aria-labelledby="stack-title">
      <div className="wrap">
        <h2 id="stack-title" className="section-title rise">
          Tech stack
        </h2>
        <p className="rise mt-4 max-w-2xl text-lg text-soft">
          The layers of a product, from the screen to the server, and where I worked on each.
        </p>
        <div className="scrolly mt-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="scrolly-picture">
            <Scene name="stack" active={active} className="h-full" />
          </div>
          <dl ref={list} className="lg:pt-[8svh] lg:pb-[26svh]">
            {stack.map((s, i) => (
              <div
                key={s.layer}
                data-active={i === active || undefined}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className="step border-t border-line py-7 lg:py-8"
              >
                <dt className="text-2xl font-bold tracking-tight [font-stretch:114%] sm:text-3xl">
                  {s.layer}
                </dt>
                <dd className="mt-2 text-lg font-semibold leading-snug">{s.tools}</dd>
                <dd className="mt-1.5 text-soft">{s.used}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
