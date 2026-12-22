import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Googlebot/GPTBot aren't in Next's default HTML-limited bot list, so on dynamic
  // pages <title>/canonical can stream into <body>. Block metadata for every UA.
  htmlLimitedBots: /.*/,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
