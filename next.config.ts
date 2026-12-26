import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The CV was called resume.pdf until December 2026; old links still work.
  redirects: async () => [
    { source: "/resume.pdf", destination: "/Bhargav-Ponkiya-CV.pdf", permanent: true },
  ],
  // A stray lockfile in the home directory would otherwise be picked as the root
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
