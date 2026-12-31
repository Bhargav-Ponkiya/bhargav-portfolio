export interface Job {
  id: string;
  company: string;
  role: string;
  dates: string;
  /** Short name and dates for the timeline. */
  short: [name: string, dates: string];
  place: string;
  /** Months after May 2022, and how long: draws the timeline to scale. */
  start: number;
  months: number;
  /** One line a client understands. */
  summary: string;
  results: { title: string; text: string; url?: string }[];
  tools: string;
}

/** May 2022 to December 2026. */
export const TIMELINE_MONTHS = 56;

// Newest first.
// Keep in step with resume.tex.
export const jobs: Job[] = [
  {
    id: "graixl",
    company: "GRAIXL",
    role: "Tech Lead",
    dates: "Jul 2026 – Present",
    short: ["GRAIXL", "Since Jul 2026"],
    place: "Remote, AI startup",
    start: 50.5,
    months: 5.5,
    summary: "I lead the architecture, the AI features and the releases of web apps and live voice services.",
    results: [
      { title: "Voice that talks in real time", text: "Designed multilingual voice features." },
      { title: "Open to AI assistants", text: "Built APIs that let them work with the product, using the Model Context Protocol (MCP)." },
      { title: "A lower cloud bill", text: "Matched the servers to their real use." },
      { title: "No waiting for slow work", text: "Moved it into background queues." },
      { title: "Connected to other systems", text: "Linked the product to other business software." },
      { title: "Explained to clients", text: "Ran technical walkthroughs for international clients." },
    ],
    tools: "OpenAI Realtime, ElevenLabs, Deepgram, LiveKit, MCP, RabbitMQ, AWS (EC2, S3, CloudFront, CloudWatch), GitHub Actions",
  },
  {
    id: "upsquare",
    company: "Upsquare Technologies",
    role: "Software Engineer",
    dates: "Feb 2026 – Jul 2026",
    short: ["Upsquare", "Feb – Jul 2026"],
    place: "Ahmedabad, India",
    start: 45,
    months: 5.5,
    summary: "I built backends, AI features and admin panels for four products.",
    results: [
      {
        title: "Sway Me Good",
        text: "Backend services, AI scoring and dashboard APIs for an influencer marketing platform.",
        url: "https://swaymegood.com/",
      },
      { title: "Compliance platform", text: "A web portal, and AI that drafts documents and turns them into PDFs." },
      { title: "SignPe", text: "Backend work for a payments product.", url: "https://signpe.com/" },
      { title: "Spinoto", text: "Website and admin panel for a mechanic booking platform.", url: "https://spinoto.com" },
    ],
    tools: "Node.js, NestJS, tRPC, GraphQL, AWS Lambda, DynamoDB, PostgreSQL, Nx, Azure OpenAI, Claude, Puppeteer, React, Next.js",
  },
  {
    id: "meditab",
    company: "Meditab Software",
    role: "Programmer Analyst",
    dates: "Dec 2022 – Jan 2026",
    short: ["Meditab Software", "Dec 2022 – Jan 2026"],
    place: "Ahmedabad, healthcare software company",
    start: 7,
    months: 38,
    summary: "For three years I built and maintained the internal web apps that other teams used every day.",
    results: [
      { title: "A faster database", text: "Added connection pooling and tuned the queries." },
      {
        title: "Slow points found and fixed",
        text: "Moved heavy calculations to worker threads, then load-tested the APIs with JMeter.",
      },
      { title: "Live progress", text: "Added live activity feeds for running scripts with Socket.io." },
    ],
    tools: "Node.js, Express, PostgreSQL, React, Socket.io, Worker Threads, JMeter",
  },
  {
    id: "codient",
    company: "Codient Tech",
    role: "Full-Stack Developer",
    dates: "May 2022 – Oct 2022",
    short: ["Codient Tech", "May – Oct 2022"],
    place: "Remote",
    start: 0,
    months: 6,
    summary: "My first job, before I finished my degree: building an online shop.",
    results: [
      { title: "Dausto", text: "Storefront, admin panel and API modules of an online shop.", url: "https://dausto.com" },
    ],
    tools: "TypeScript, Express, MongoDB, Next.js, React, Zod",
  },
];

/** The layers of a product, top to bottom, each with the place it was used. */
export const stack = [
  {
    layer: "Frontend",
    tools: "Next.js, React, TypeScript, Tailwind CSS, Redux, React Query, Three.js",
    used: "Shop and admin panel at Codient, compliance portal at Upsquare, internal tools at Meditab",
  },
  {
    layer: "Backend",
    tools: "Node.js, NestJS, Express, REST, GraphQL, tRPC, WebSockets, MCP",
    used: "APIs for AI assistants at GRAIXL, typed APIs at Upsquare",
  },
  {
    layer: "AI and voice",
    tools: "OpenAI Realtime, Claude, Gemini, RAG, LiveKit (WebRTC), Deepgram, ElevenLabs",
    used: "Multilingual voice at GRAIXL, AI document drafting at Upsquare",
  },
  {
    layer: "Background work",
    tools: "RabbitMQ, AWS Lambda, Worker Threads, webhooks, n8n",
    used: "Queues at GRAIXL, scheduled jobs at Upsquare, heavy calculations at Meditab",
  },
  {
    layer: "Data",
    tools: "PostgreSQL, MongoDB, DynamoDB, MySQL, Redis, pgvector",
    used: "Query tuning and pooling at Meditab, DynamoDB at Upsquare, MongoDB at Codient",
  },
  {
    layer: "Cloud and delivery",
    tools: "AWS (EC2, S3, CloudFront, CloudWatch), Docker, GitHub Actions, Vercel, Render, Cloudflare",
    used: "Servers and releases at GRAIXL, every project below",
  },
  {
    layer: "Testing and docs",
    tools: "Jest, Vitest, Playwright, JMeter, manual edge-case tests, Claude Code, Antigravity",
    used: "Load tests at Meditab, automated tests and written results in every project below",
  },
];
