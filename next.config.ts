import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * - With a custom domain (the plan), leave NEXT_PUBLIC_BASE_PATH empty.
 * - Without one (served at username.github.io/repo-name), set
 *   NEXT_PUBLIC_BASE_PATH=/repo-name at build time.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: process.env.NEXT_ASSET_PREFIX || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
