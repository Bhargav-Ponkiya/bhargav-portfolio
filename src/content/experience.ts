export interface Job {
  company: string;
  role: string;
  dates: string;
  place: string;
  points: string[];
  products?: { name: string; text: string; url?: string }[];
}

// **Text** is highlighted on the page.
// Keep in step with resume.tex.
export const jobs: Job[] = [
  {
    company: "GRAIXL",
    role: "Tech Lead",
    dates: "Jul 2026 – Present",
    place: "Remote, European AI startup",
    points: [
      "Lead architecture, AI features and production releases across web apps and real-time voice services.",
      "Built **an API that lets AI assistants work inside the product**, tested with Claude Code, using the Model Context Protocol (MCP) with standard authentication.",
      "Designed a multilingual real-time voice pipeline with OpenAI Realtime, ElevenLabs, Deepgram and LiveKit.",
      "**Cut the AWS bill by about $220 a month**: a month of CloudWatch data justified a smaller server, and unused ones went.",
      "Connected the product to the Odoo and Recruitee hiring systems, and ran technical walkthroughs for international client teams.",
    ],
  },
  {
    company: "Upsquare Technologies",
    role: "Software Engineer",
    dates: "Feb 2026 – Jul 2026",
    place: "Ahmedabad, India",
    points: [],
    products: [
      {
        name: "Sway Me Good",
        text: "Loyalty service and AI authenticity scoring for **an influencer platform with 25+ microservices**. Node.js, tRPC, GraphQL, AWS Lambda, DynamoDB.",
        url: "https://swaymegood.com/",
      },
      {
        name: "VERSYS",
        text: "Compliance portal that drafts safety documents with Claude and turns them into PDFs. Node.js, React, Puppeteer, AWS S3.",
      },
      {
        name: "Spinoto",
        text: "Landing page and admin panel for a mechanic booking platform. Next.js.",
        url: "https://spinoto.com",
      },
      {
        name: "SignPe",
        text: "Role-based access control for a payments backend. NestJS, PostgreSQL.",
        url: "https://signpe.com/",
      },
    ],
  },
  {
    company: "Meditab Software",
    role: "Programmer Analyst",
    dates: "Dec 2022 – Jan 2026",
    place: "Ahmedabad, India",
    points: [
      "Built and maintained the internal web apps **that QA teams used every day**. Node.js, PostgreSQL, React.",
      "Added live progress tracking for automation scripts with Socket.io.",
      "Tuned queries and connection pooling, moved heavy work to worker threads, and load-tested the APIs with JMeter.",
    ],
  },
  {
    company: "Codient Tech",
    role: "Full-Stack Developer",
    dates: "May 2022 – Oct 2022",
    place: "Remote",
    points: [],
    products: [
      {
        name: "Dausto",
        text: "Storefront, admin panel and API for an online shop, with one-time-password login. Next.js, React, Express, MongoDB.",
        url: "https://dausto.com",
      },
    ],
  },
];

export const skills = [
  ["Core", "TypeScript, Node.js, NestJS, Next.js, React, PostgreSQL, AWS"],
  ["AI", "Model Context Protocol, OpenAI Realtime, Claude, Gemini, RAG, LiveKit, Deepgram, ElevenLabs"],
  ["Data and messaging", "MongoDB, DynamoDB, MySQL, Redis, pgvector, RabbitMQ"],
  ["APIs", "REST, GraphQL, tRPC, WebSockets, webhooks, Express"],
  ["Running it", "Docker, GitHub Actions, CloudWatch, Lambda, Vercel, Render, JMeter"],
  ["Also", "n8n, Python (basics), SQL, Claude Code"],
] as const;
