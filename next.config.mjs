import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const config = {
  // silences the multi-lockfile workspace-root warning
  outputFileTracingRoot: __dirname,
  images: {
    // The optimizer can't run in a static export, so serve originals there;
    // `next start` / hosted deploys get full on-the-fly optimization.
    unoptimized: process.env.EXPORT === "1",
    // the hero photo asks for 88; Next 16 requires every quality used to be
    // declared here
    qualities: [75, 88],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // EXPORT=1 npm run build → static site in out/ (separate distDir so the dev server cache survives)
  ...(process.env.EXPORT === "1"
    ? { output: "export", distDir: ".next-export" }
    : {}),
};

export default config;
