import type { NextConfig } from "next";

// GitHub Pages serves this demo from /hostel-management-demo/. Local dev runs at /.
// The Pages workflow sets PAGES_BASE_PATH=/hostel-management-demo.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
