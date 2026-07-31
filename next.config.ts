import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Gear images are arbitrary provider-supplied URLs (see GearItem.imageUrl),
    // not a fixed set of known hosts, so remote patterns stay permissive.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
    // Seed/placeholder gear images (placehold.co, etc.) are served as SVG,
    // which next/image blocks by default (SVGs can embed scripts). Allow it,
    // mitigated exactly as Next's own docs recommend: force any direct visit
    // to the optimizer URL to download rather than render, and disable
    // script execution entirely via CSP.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
