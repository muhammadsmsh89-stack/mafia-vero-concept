import type { NextConfig } from "next";

const repoName = "mafia-vero-concept";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  // Next.js dev mode blocks requests to dev-only assets/endpoints (including
  // the HMR websocket) from any origin other than localhost by default.
  // Without this, opening the dev server from a phone via the LAN IP loads
  // the initial HTML fine but the HMR socket gets rejected and the page
  // never finishes becoming interactive — it just sits blank.
  allowedDevOrigins: ["192.168.1.83"],
};

export default nextConfig;
