import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

// The workspace path has spaces and non-ASCII characters; pinning the root
// keeps Turbopack from mis-detecting it. Do not replace with auto-detection.
const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root,
  },
};

export default nextConfig;
