import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/openclaw-site-',
  images: {
    unoptimized: true, // required for static export
  },
};

export default nextConfig;
