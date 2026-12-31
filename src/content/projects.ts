import type { StaticImageData } from "next/image";
import debrief from "@/assets/debrief.png";
import pulseboard from "@/assets/pulseboard.png";
import storeysun from "@/assets/storeysun.png";
import tillpause from "@/assets/tillpause.png";

export interface Project {
  id: string;
  name: string;
  /** One sentence: what the visitor gets. */
  promise: string;
  /** The engineering behind it. */
  how: string;
  /** Measured results only, with what was tested. */
  result: string;
  source: string;
  /** Something a visitor should know before opening it. */
  note?: string;
  stack: string;
  live: string;
  code: string;
  image: { src: StaticImageData; alt: string };
}

const COLD_START = "Free hosting: if it’s asleep, it takes 30 to 90 seconds to wake.";

// To add a project: add an entry here, an image in src/assets and a
// `.panel-<id>` colour in globals.css.
export const projects: Project[] = [
  {
    id: "pulseboard",
    name: "PulseBoard",
    promise: "Tells a small team which change broke production.",
    how: "Four NestJS services over RabbitMQ turn an error spike into one incident, rank the recent commits and write a report with evidence.",
    result:
      "30 scripted incidents. With no commit at fault, it blamed one in 0 of 10 cases, down from 10. In the other 20, it named the right one first in half.",
    source: "https://github.com/Bhargav-Ponkiya/PulseBoard#how-often-is-it-right",
    note: COLD_START,
    stack: "NestJS, Next.js, PostgreSQL, MongoDB, Redis, RabbitMQ, Gemini",
    live: "https://pulseboard-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/PulseBoard",
    image: {
      src: pulseboard,
      alt: "A PulseBoard report. It names the commit that changed item.product.price, suggests reverting it, and lists the evidence.",
    },
  },
  {
    id: "debrief",
    name: "Debrief",
    promise: "Answers customers by voice, and shows the source.",
    how: "Speech streams over WebRTC to a Node.js service that searches the company’s documents. Code checks that every answer has a source.",
    result:
      "a median 0.98 s to start replying at the server, 1.63 s for a caller in India (58 replies). In 40 replies to 10 questions the documents don’t cover, it made up none.",
    source: "https://github.com/Bhargav-Ponkiya/debrief#measured-results",
    note: `${COLD_START} In the EU, UK and some other countries you hear a recorded call.`,
    stack: "Node.js, Express, React, LiveKit, Deepgram, Gemini, MongoDB",
    live: "https://debrief-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/debrief",
    image: {
      src: debrief,
      alt: "A Debrief call. The answer about a $120 service sits next to the highlighted handbook passage. A question the handbook doesn’t cover gets a message form.",
    },
  },
  {
    id: "tillpause",
    name: "Tillpause",
    promise: "AI prepares the refund. A person approves the big ones.",
    how: "AI only reads the message; plain code decides about money. Large refunds wait for a signed link that works once, and every decision is logged.",
    result: "0 refunds outside the rules in 30 messages I wrote, 14 of them trying to trick it.",
    source: "https://github.com/Bhargav-Ponkiya/tillpause#is-it-safe",
    note: "The public page replays recorded runs. The full system runs on your own computer.",
    stack: "n8n, Node.js, TypeScript, PostgreSQL, Docker, Gemini",
    live: "https://tillpause-bhargavp.vercel.app",
    code: "https://github.com/Bhargav-Ponkiya/tillpause",
    image: {
      src: tillpause,
      alt: "Tillpause. A $140 refund waits at a closed gate, above the email that asks a manager to decide.",
    },
  },
  {
    id: "storeysun",
    name: "Storeysun",
    promise: "See the sun in a flat before you choose it.",
    how: "A building in 3D, made from one data file. The browser works out real sunlight for every window in a background thread, and AI turns a sentence into search filters.",
    result:
      "sun positions within 0.008° of NASA’s. AI got 28 of 30 searches exactly right, up from 23 before I improved its instructions.",
    source: "https://github.com/Bhargav-Ponkiya/storeysun#measured",
    note: "The buildings, flats and prices are invented.",
    stack: "React, Three.js, TypeScript, Hono, Cloudflare Workers, D1",
    live: "https://storeysun.bhargavp.workers.dev",
    code: "https://github.com/Bhargav-Ponkiya/storeysun",
    image: {
      src: storeysun,
      alt: "A flat in Storeysun, seen from above. Afternoon light falls across the living room and three bedrooms.",
    },
  },
];
