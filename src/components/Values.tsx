"use client";

import { values } from "@/content/values";
import Scene from "./Scene";
import { useActiveStep } from "./useActiveStep";

export default function Values() {
  const [list, active] = useActiveStep<HTMLUListElement>();
  return (
    <section id="how-i-work" className="section" aria-labelledby="values-title">
      <div className="wrap">
        <h2 id="values-title" className="section-title rise">
          How I work
        </h2>
        <p className="rise mt-5 max-w-2xl text-xl leading-snug">
          AI can write code for anyone now. It can’t care whether your product works. When I
          commit to something, I do.
        </p>
        <div className="scrolly mt-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="scrolly-picture">
            <Scene name="values" active={active} className="h-full" />
          </div>
          <ul ref={list}>
            {values.map((v, i) => (
              <li
                key={v.title}
                data-active={i === active || undefined}
                className="step flex min-h-[46svh] flex-col justify-center py-8 lg:min-h-[48svh]"
              >
                <h3 className="text-[1.75rem] leading-tight sm:text-[2.6rem]">{v.title}</h3>
                <p className="mt-4 max-w-xl text-lg">{v.text}</p>
                {v.proof && <p className="mt-3 max-w-xl text-soft">{v.proof}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
