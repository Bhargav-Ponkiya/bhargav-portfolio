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
  points: string[];
  products?: { name: string; text: string; url?: string }[];
  tools: string;
}

/** May 2022 to December 2026. */
export const TIMELINE_MONTHS = 56;

// Newest first. **Text** is highlighted on the page.
// Keep in step with resume.tex.
export const jobs: Job[] = [
  {
    id: "graixl",
    company: "GRAIXL",
    role: "Tech Lead",
    dates: "Jul 2026 – Present",
    short: ["GRAIXL", "Since Jul 2026"],
    place: "Remote, European AI startup",
    start: 50.5,
    months: 5.5,
    points: [
      "Lead the architecture, the AI features and the production releases of web apps and real-time voice services.",
      "Built **an API that lets AI assistants work inside the product**, using the Model Context Protocol (MCP) with standard authentication.",
      "Designed a **multilingual voice pipeline that talks in real time**, from the caller’s microphone to the model and back.",
      "Moved slow work out of the request path and into RabbitMQ queues, so users don’t wait for it.",
      "**Cut the AWS bill by about $220 a month**: a month of server data justified a smaller machine, and unused ones went.",
      "Connected the product to the Odoo and Recruitee hiring systems, and ran technical walkthroughs for international client teams.",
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
    points: [],
    products: [
      {
        name: "Sway Me Good",
        text: "Built two services in **a platform with 25+ microservices**: loyalty, and an AI score for how authentic a campaign is, run on a schedule with AWS Lambda and DynamoDB. Designed typed APIs for the analytics dashboards.",
        url: "https://swaymegood.com/",
      },
      {
        name: "VERSYS",
        text: "Built a compliance portal and **a pipeline that drafts safety documents with Claude**, turns them into PDFs and stores them on S3.",
      },
      {
        name: "SignPe",
        text: "Role-based access control for a payments backend.",
        url: "https://signpe.com/",
      },
      {
        name: "Spinoto",
        text: "Landing page and admin panel for a mechanic booking platform.",
        url: "https://spinoto.com",
      },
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
    points: [
      "Built and maintained, for three years, the internal web apps **that QA teams used every day** to run their automation.",
      "Made the database faster with connection pooling and tuned queries.",
      "Moved heavy calculations to worker threads, then load-tested the APIs with JMeter to find and fix the slow points.",
      "Added live progress and activity feeds for running scripts with Socket.io.",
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
    points: [],
    products: [
      {
        name: "Dausto",
        text: "Built the storefront, admin panel and API modules of an online shop, with one-time-password login and automatic order messages.",
        url: "https://dausto.com",
      },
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
    used: "An API for AI assistants at GRAIXL, typed APIs and access control at Upsquare",
  },
  {
    layer: "AI and voice",
    tools: "OpenAI Realtime, Claude, Gemini, RAG, LiveKit (WebRTC), Deepgram, ElevenLabs",
    used: "Multilingual voice at GRAIXL, document drafting and content scoring at Upsquare",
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
    used: "Servers, releases and costs at GRAIXL, every project below",
  },
  {
    layer: "Testing and docs",
    tools: "Jest, Vitest, Playwright, JMeter, manual edge-case tests, Claude Code",
    used: "Load tests at Meditab, automated tests and written results in every project below",
  },
];
