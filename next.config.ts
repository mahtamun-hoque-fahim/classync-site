import type { NextConfig } from "next";

/* A single static page: `output: "export"` writes plain files to `out/`. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
