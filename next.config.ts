import type { NextConfig } from "next";

// En local NEXT_PUBLIC_BASE_PATH está vacío; en CI toma el valor de
// configure-pages outputs.base_path (p. ej. "/olympus-basketball-club").
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const basePath = rawBasePath.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
};

export default nextConfig;
