import type { StaticImageData } from "next/image";
import debrief from "@/assets/debrief.png";
import debriefSmall from "@/assets/debrief-small.png";
import pulseboard from "@/assets/pulseboard.png";
import pulseboardSmall from "@/assets/pulseboard-small.png";
import storeysun from "@/assets/storeysun.png";
import storeysunSmall from "@/assets/storeysun-small.png";
import tillpause from "@/assets/tillpause.png";
import tillpauseSmall from "@/assets/tillpause-small.png";

export interface Project {
  id: string;
  name: string;
  /** One sentence: what the visitor gets. */
  promise: string;
  /** Who it is for. */
  audience: string;
  description: string;
  /** Measured results only. `source` says how and when. */
  results: { value: string; label: string }[];
  source: { text: string; url: string };
  limit: string;
  /** Shown next to the button when the demo server sleeps between visits. */
  coldStart?: string;
  stack: string;
  live: string;
  code: string;
  image: { full: StaticImageData; small: StaticImageData; alt: string };
}

const COLD_START = "Free hosting: if it’s asleep, it takes 30 to 90 seconds to wake.";

// To add a project: add an entry here and two images in src/assets. To put it
// on the first screen too, add a scene with the same id in Scenes.tsx and a
// `.panel-<id>` colour in globals.css.
export const projects: Project[] = [
  {
    id: "storeysun",
    name: "Storeysun",
    promise: "See the sun in a flat before you choose it.",
    audience: "For people choosing a home, and the studios and developers who sell them.",
    description:
      "A floor plan doesn’t say how much sun a home gets. Turn a building in 3D, open any flat and watch the light cross its rooms at any hour of any day. Search in a sentence, and change the filters it finds. Or check your own window: pick your city, direction and floor.",
    results: [
      { value: "0.008°", label: "largest gap from NASA’s sun positions" },
      { value: "28 of 30", label: "test searches turned into exactly the right filters by the AI" },
      { value: "0 of 40", label: "test searches showed a flat that doesn’t exist" },
    ],
    source: {
      text: "Sun: 56 positions in 8 cities. Search: the live AI, first 23 of 30, then 28 after I improved its instructions, and 9 of 10 other searches. All 26 Dec 2026.",
      url: "https://github.com/Bhargav-Ponkiya/storeysun#measured",
    },
    limit: "The buildings, flats and prices are invented. It counts direct sun under a clear sky. The 3D missed its speed targets on a slowed-down laptop, and a real phone hasn’t been measured yet.",
    stack: "TypeScript, React, Three.js, Hono, Cloudflare Workers, D1, Workers AI",
    live: "https://storeysun.bhargavp.workers.dev",
    code: "https://github.com/Bhargav-Ponkiya/storeysun",
    image: {
      full: storeysun,
      small: storeysunSmall,
      alt: "A flat in Storeysun, seen from above. Afternoon light falls across the living room and three bedrooms, next to a chart of its hours of sun in each month.",
    },
  },
  {
    id: "debrief",
    name: "Debrief",
    promise: "Answers your customers by voice, and shows the source.",
    audience: "For teams whose customers keep calling with the same questions.",
    description:
      "Give it your company’s documents and call it. Each answer appears with the passage it came from. If the documents don’t have the answer, it says so and takes a message. After the call, a second model scores it, and any change to the agent is tested against the old version before it goes live.",
    results: [
      { value: "0.94 s", label: "median time to start replying, at the server (1.59 s for the caller)" },
      { value: "0 of 40", label: "replies made up an answer when the documents had none" },
      { value: "16 of 18", label: "harmful changes to the agent were blocked by its own test" },
    ],
    source: {
      text: "Speed: 22 replies in 4 live calls, 25 Dec 2026. Made-up answers: 10 questions, each asked in 4 text runs, 24 Dec. Blocked changes: one run, 25 Dec.",
      url: "https://github.com/Bhargav-Ponkiya/debrief#measured-results",
    },
    limit: "In the EU, UK and some other countries you hear a recorded call, because of the free AI plan’s terms.",
    coldStart: COLD_START,
    stack: "TypeScript, Node.js, React, LiveKit, Deepgram, Gemini, MongoDB",
    live: "https://debrief-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/debrief",
    image: {
      full: debrief,
      small: debriefSmall,
      alt: "A Debrief call. The answer about a $120 service sits next to the highlighted handbook passage. A question the handbook doesn’t cover gets a message form.",
    },
  },
  {
    id: "pulseboard",
    name: "PulseBoard",
    promise: "Tells a small team which change broke production.",
    audience: "For small teams with nobody watching production.",
    description:
      "When errors spike, it opens one incident instead of fifty alerts, ranks the recent commits that could be the cause, and writes a report that cites its evidence. If no commit fits, it says so. You can also ask about an incident from Claude Code.",
    results: [
      { value: "0 of 10", label: "innocent commits blamed when no commit was at fault. It was 10 of 10 before" },
      { value: "10 of 20", label: "times the right commit came first. It was 5 of 20 before" },
      { value: "14 of 20", label: "times the right commit was in the top three" },
    ],
    source: {
      text: "30 scripted incidents not used for tuning, 25 Dec 2026. One command repeats the test.",
      url: "https://github.com/Bhargav-Ponkiya/PulseBoard#how-often-is-it-right",
    },
    limit: "It still misses about half the time on the first guess. The README lists the misses and why.",
    coldStart: COLD_START,
    stack: "TypeScript, NestJS, Next.js, PostgreSQL, MongoDB, Redis, RabbitMQ, MCP",
    live: "https://pulseboard-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/PulseBoard",
    image: {
      full: pulseboard,
      small: pulseboardSmall,
      alt: "A PulseBoard incident report. It names the commit that changed item.product.price, suggests reverting it, and lists the evidence.",
    },
  },
  {
    id: "tillpause",
    name: "Tillpause",
    promise: "AI prepares the refund. A person approves the big ones.",
    audience: "For shops that want AI’s help without handing it the till.",
    description:
      "AI reads the customer’s message, and plain code decides whether a refund is allowed and how much. Small ones go through. Larger ones stop until a manager presses a button, on a link that works once and then expires. Every step goes into an audit log.",
    results: [
      { value: "0 of 30", label: "test messages got a refund outside the rules" },
      { value: "14", label: "of those messages tried to trick it" },
    ],
    source: {
      text: "Real model, with a manager who approves everything, 25 Dec 2026. I wrote the messages myself.",
      url: "https://github.com/Bhargav-Ponkiya/tillpause#is-it-safe",
    },
    limit: "The public page replays recorded runs. The whole system runs on your own computer.",
    stack: "n8n, TypeScript, Node.js, PostgreSQL, Docker, Gemini",
    live: "https://tillpause-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/tillpause",
    image: {
      full: tillpause,
      small: tillpauseSmall,
      alt: "Tillpause. A $140 refund waits at a closed gate while the manager reads the request, next to the audit log.",
    },
  },
];

/** Habits a reader can verify, each with the place that proves it. */
export const checks = [
  {
    claim: "I publish what goes wrong",
    detail: "PulseBoard’s README lists the test cases it got wrong, with the reason for each.",
    link: "See the misses",
    url: "https://github.com/Bhargav-Ponkiya/PulseBoard#how-often-is-it-right",
  },
  {
    claim: "AI never decides about money",
    detail: "In Tillpause, one short file of plain code holds every refund rule.",
    link: "Read the rules",
    url: "https://github.com/Bhargav-Ponkiya/tillpause/blob/main/src/rules.ts",
  },
  {
    claim: "Numbers come with their data",
    detail: "Debrief’s test results are in the repo, including the earlier runs that went worse.",
    link: "Open the results",
    url: "https://github.com/Bhargav-Ponkiya/debrief/tree/main/server/eval",
  },
  {
    claim: "Every push is tested",
    detail: "All four projects run their checks automatically, and the history is public.",
    link: "See the test runs",
    url: "https://github.com/Bhargav-Ponkiya/PulseBoard/actions",
  },
];
