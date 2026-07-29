import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Gear images are arbitrary provider-supplied URLs (see GearItem.imageUrl),
    // not a fixed set of known hosts, so remote patterns stay permissive.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

export default nextConfig;
