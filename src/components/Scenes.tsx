"use client";

import { useState } from "react";

// Three small samples of what each product does. The text comes from real runs
// (Debrief call and Tillpause recordings) and from PulseBoard's sample shop and
// public benchmark. Nothing here calls a server.

function DebriefScene() {
  const [found, setFound] = useState(true);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Ask Debrief">
        <button className="choice" aria-pressed={found} onClick={() => setFound(true)}>
          “How much is a full service?”
        </button>
        <button className="choice" aria-pressed={!found} onClick={() => setFound(false)}>
          “Do you price match?”
        </button>
      </div>
      <div aria-live="polite" key={String(found)} className="flex-1 space-y-4">
        <p className="text-xl font-semibold leading-snug">
          {found
            ? "“A full service costs $120.”"
            : "“I can’t find that in the documents I have, so I won’t guess.”"}
        </p>
        <div className="settle rounded-lg bg-white p-4 text-[0.9375rem]">
          {found ? (
            <>
              <p className="mb-2 font-semibold">Source: shop handbook, page on repairs</p>
              <p className="leading-relaxed">
                <span className="sweep">
                  A full service costs $120 and adds wheel truing, new cables and a deep
                  clean.
                </span>
              </p>
            </>
          ) : (
            <>
              <p className="mb-2 font-semibold">Not in the documents</p>
              <p className="leading-relaxed">
                The caller can leave a message. The question goes on the owner’s list.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

const incidents = {
  cart: {
    label: "Checkout error",
    error: "TypeError: Cannot read properties of undefined (reading 'price')",
    commits: [
      "catalog: show low-stock badge on product cards",
      "checkout: apply member discount before tax",
      "checkout: add order confirmation email preview",
    ],
    guilty: 1,
    verdict: "Most likely cause",
    why: "It changed the line that crashes.",
  },
  disk: {
    label: "Disk full",
    error: "psycopg2.errors.DiskFull: No space left on device",
    commits: ["Add type hints to the stock repository", "Test negative stock"],
    guilty: -1,
    verdict: "No likely culprit",
    why: "Nothing links a commit to this error, so none is blamed.",
  },
};

function PulseBoardScene() {
  const [id, setId] = useState<keyof typeof incidents>("cart");
  const incident = incidents[id];
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pick an incident">
        {(Object.keys(incidents) as (keyof typeof incidents)[]).map((key) => (
          <button
            key={key}
            className="choice"
            aria-pressed={id === key}
            onClick={() => setId(key)}
          >
            {incidents[key].label}
          </button>
        ))}
      </div>
      <div aria-live="polite" key={id} className="flex-1 space-y-4">
        <p className="font-mono text-[0.8125rem] leading-relaxed text-[#ff9b91]">
          {incident.error}
        </p>
        <ul className="border-t border-white/20 text-[0.9375rem]">
          {incident.commits.map((commit, i) => (
            <li
              key={commit}
              className={`border-b border-white/20 py-2 ${
                i === incident.guilty
                  ? "settle -mx-3 rounded-md border-transparent bg-[#d8281c] px-3 font-semibold text-white"
                  : "text-white/75"
              }`}
            >
              {commit}
            </li>
          ))}
        </ul>
        <p className="settle">
          <strong className="text-xl font-semibold">{incident.verdict}.</strong>{" "}
          <span className="text-white/75">{incident.why}</span>
        </p>
      </div>
    </>
  );
}

type Decision = "waiting" | "approved" | "declined";

const decisionText: Record<Decision, string> = {
  waiting: "Above $25, so it waits. You are the manager.",
  approved: "Refund made: $140.00 for the wool coat.",
  declined: "No refund was made. A person reviewed it and declined.",
};

function TillpauseScene() {
  const [state, setState] = useState<Decision>("waiting");
  return (
    <>
      <p className="text-[0.9375rem] font-medium">
        “The wool coat is two sizes too small. I am sending it back, please refund me.”
      </p>
      <div className="belt" data-state={state} aria-hidden="true">
        <div className="gate" />
        <div className="receipt">
          <span className="block text-sm">Amara</span>
          <span className="block text-xl font-bold">$140.00</span>
        </div>
      </div>
      <p aria-live="polite" className="text-lg font-semibold leading-snug">
        {decisionText[state]}
      </p>
      <div className="mt-auto flex flex-wrap gap-2">
        {state === "waiting" ? (
          <>
            <button className="choice choice-solid" onClick={() => setState("approved")}>
              Approve $140
            </button>
            <button className="choice" onClick={() => setState("declined")}>
              Decline
            </button>
          </>
        ) : (
          <button className="choice" onClick={() => setState("waiting")}>
            Start again
          </button>
        )}
      </div>
    </>
  );
}

export const scenes: Record<string, () => React.ReactNode> = {
  debrief: DebriefScene,
  pulseboard: PulseBoardScene,
  tillpause: TillpauseScene,
};

export default function Scene({ id }: { id: string }) {
  const Current = scenes[id];
  return Current ? <Current /> : null;
}
