import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: isProd ? "/mnmlts" : undefined,
  assetPrefix: isProd ? "/mnmlts" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
